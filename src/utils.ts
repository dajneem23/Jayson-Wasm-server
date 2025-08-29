export const withTiming = (fn: Function) => {
    return async (...args: any[]) => {
        const start = performance.now();
        const result = await fn(...args);
        const end = performance.now();
        console.log(`Execution time: ${end - start} ms`);
        return result;
    };
};

export const withLogging = (fn: Function) => {
    return async (...args: any[]) => {
        console.log(`Calling function ${fn.name} with arguments:`, args);
        const result = await fn(...args);
        console.log(`Function ${fn.name} returned:`, result);
        return result;
    };
};