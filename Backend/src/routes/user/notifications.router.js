import { Router } from 'express'
import { asyncHandler } from '@/utils/helpers'
import * as notificationsController from '@/app/controllers/user/notifications.controller'
import * as notificationsRequest from '@/app/requests/user/notifications.request'
import validate from '@/app/middleware/user/validate'

const notificationsRouter = Router()

notificationsRouter.post('/',
    asyncHandler(validate(notificationsRequest.createNotificationRequest)),
    asyncHandler(notificationsController.createNotificationController)
)
notificationsRouter.get('/', asyncHandler(notificationsController.getNotificationsController))
notificationsRouter.get('/:id', asyncHandler(notificationsController.getNotificationByIdController))
notificationsRouter.put('/:id',
    asyncHandler(validate(notificationsRequest.updateNotificationRequest)),
    asyncHandler(notificationsController.updateNotificationController)
)
notificationsRouter.delete('/:id', asyncHandler(notificationsController.deleteNotificationController))

export default notificationsRouter