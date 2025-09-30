package com.notibankapp

import android.content.Intent
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.util.Log
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableMap

class NotificationListener : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification) {
        Log.d("NotificationListener", "Notification posted: ${sbn.packageName}")
        
        // Kiểm tra nếu là thông báo ngân hàng
        if (isBankNotification(sbn.packageName)) {
            val notificationData = extractNotificationData(sbn)
            sendToReactNative(notificationData)
        }
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification) {
        Log.d("NotificationListener", "Notification removed: ${sbn.packageName}")
        // TODO: Xử lý khi thông báo bị xóa
    }

    private fun isBankNotification(packageName: String): Boolean {
        val bankPackages = listOf(
            "com.vietcombank.mobile",
            "com.tpb.mobile",
            "com.techcombank.mobile",
            "com.mbbank.mobile",
            "com.acb.mobile",
            "com.vpbank.mobile",
            "com.shinhan.mobile",
            "com.hdbank.mobile"
        )
        return bankPackages.contains(packageName)
    }

    private fun extractNotificationData(sbn: StatusBarNotification): WritableMap {
        val data = Arguments.createMap()
        val notification = sbn.notification
        val extras = notification.extras

        data.putString("packageName", sbn.packageName)
        data.putString("title", extras.getString("android.title") ?: "")
        data.putString("text", extras.getString("android.text") ?: "")
        data.putLong("postTime", sbn.postTime)
        data.putString("bankName", getBankName(sbn.packageName))
        
        return data
    }

    private fun getBankName(packageName: String): String {
        return when (packageName) {
            "com.vietcombank.mobile" -> "Vietcombank"
            "com.tpb.mobile" -> "TPBank"
            "com.techcombank.mobile" -> "Techcombank"
            "com.mbbank.mobile" -> "MB Bank"
            "com.acb.mobile" -> "ACB"
            "com.vpbank.mobile" -> "VPBank"
            "com.shinhan.mobile" -> "Shinhan Bank"
            "com.hdbank.mobile" -> "HDBank"
            else -> "Unknown"
        }
    }

    private fun sendToReactNative(data: WritableMap) {
        try {
            // Gửi broadcast để React Native nhận
            val intent = Intent("NOTIFICATION_RECEIVED")
            intent.putExtra("notificationData", data.toString())
            sendBroadcast(intent)
            
            Log.d("NotificationListener", "Sent notification data to React Native: ${data.toString()}")
        } catch (e: Exception) {
            Log.e("NotificationListener", "Error sending to React Native", e)
        }
    }
}