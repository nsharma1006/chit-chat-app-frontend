

export type messageFormat = {
  "type" : "all" | "dm" | "room"  ,
  "payload" : {
    "date" ?: string ,
    "roomId" ?: string,
    "recieverId" ?: string,
    "message" : string,
    "senderId" ?: string,
  }
}