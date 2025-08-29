import { Handlers  } from "./server.ts";
import { JSONRPCRequestLike} from "jayson";

export type IHandlers = typeof Handlers;


export type JSONRPCRequestLike = Array<JSONRPCRequestLike>;
