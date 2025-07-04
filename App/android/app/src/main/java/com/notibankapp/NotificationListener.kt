package com.notiBankApp

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.util.Log

class NotificationListener : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification) {
        Log.d("NotificationListener", "Notification posted: ${sbn.packageName}")
        // TODO: Xử lý nội dung thông báo và gửi webhook ở đây
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification) {
        Log.d("NotificationListener", "Notification removed: ${sbn.packageName}")
        // TODO: Xử lý khi thông báo bị xóa
    }
}