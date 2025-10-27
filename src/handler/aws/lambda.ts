import type { Callback, Context, Handler } from 'aws-lambda';
import { AppSyncHandler } from './appsync';

export const handler: Handler = async (
  event: any,
  context: Context,
  callback: Callback,
) => {
  console.log('event', event);
  // diference between appsync or gatewayapi
  return AppSyncHandler(event)
};
