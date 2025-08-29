 import jayson from 'jayson';
import connect from 'connect';
import bodyParser from 'body-parser';
import winston from "winston"
import { greet } from './packages/greet/pkg/wasm.js';
import { withLogging, withTiming } from './utils.ts';
const app = connect();
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'user-service' },
  transports: [
    new winston.transports.Console({
        format: winston.format.simple()
    }),
    //
    // - Write all logs with importance level of `error` or higher to `error.log`
    //   (i.e., error, fatal, but not other levels)
    //
    new winston.transports.File({ filename: './logs/error.log', level: 'error' }),
    //
    // - Write all logs with importance level of `info` or higher to `combined.log`
    //   (i.e., fatal, error, warn, and info, but not trace)
    //
    new winston.transports.File({ filename: './logs/combined.log' }),
  ],
});
// Example usage of the greet function from the WebAssembly module
export const Handlers = {
    greet_js:  async(args: any[], callback: Function) => {
        callback(null, await withLogging(withTiming((name)=>{
            return `Hello, ${name}! (from JavaScript)`;
        })).call(null, args[0]));
    },
    greet_rs:  async (args: any[], callback: Function) => {
         callback(null, await withLogging(withTiming(greet)).call(null,args[0]));
    }
}

// create a server
const server = new jayson.Server(Handlers);


app.use(
    (req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            res.end();
            return;
        }
        next();
    }
);

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(server.middleware({
    end: false
}));

app.use((err: any, req: any, res: any, next: any) => {
    logger.error(err.stack);
    res.status(500).send('Something broke!');
});

// Optionally, you can add winston logging middleware

app.use((req:any, res:any, next) => {
    logger.info(`Request received: ${req.method} ${req.url}`,req.body);
    logger.info(`Response status: ${res.statusCode}`);
    next();
});

app.listen(3000);
console.log('JSON-RPC server listening on port 3000');