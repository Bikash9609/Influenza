export function getThreadUsersFromThread(thread: ThreadDetail) {
  const sender = thread.is_chat_owner ? thread.project.user : thread.receiver;
  const receiver = thread.is_chat_owner ? thread.receiver : thread.project.user;

  return { sender, receiver, sender_id: sender.id, receiver_id: receiver.id };
}
