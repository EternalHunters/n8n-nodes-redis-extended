"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisExtended = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const redis_1 = require("redis");
const set_1 = __importDefault(require("lodash/set"));
function setupRedisClient(credentials) {
    return (0, redis_1.createClient)({
        socket: {
            host: credentials.host,
            port: credentials.port,
            tls: credentials.ssl === true,
        },
        database: credentials.database,
        username: credentials.user || undefined,
        password: credentials.password || undefined,
    });
}
async function redisConnectionTest(credential) {
    const credentials = credential.data;
    try {
        const client = setupRedisClient(credentials);
        await client.connect();
        await client.ping();
        await client.quit();
        return {
            status: 'OK',
            message: 'Connection successful!',
        };
    }
    catch (error) {
        return {
            status: 'Error',
            message: error.message,
        };
    }
}
class RedisExtended {
    constructor() {
        this.description = {
            displayName: 'Redis Extended',
            name: 'redisExtended',
            icon: 'file:redis-extended.svg',
            group: ['input'],
            version: 1,
            description: 'Comprehensive Redis operations including key management, strings, hashes, lists, sets, and sorted sets',
            defaults: {
                name: 'Redis Extended',
            },
            inputs: ["main"],
            outputs: ["main"],
            usableAsTool: true,
            credentials: [
                {
                    name: 'redis',
                    required: true,
                    testedBy: 'redisConnectionTest',
                },
            ],
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'APPEND',
                            value: 'append',
                            description: 'Append value to a string',
                            action: 'Append value to a string',
                        },
                        {
                            name: 'DECR',
                            value: 'decr',
                            description: 'Decrement a key by 1',
                            action: 'Decrement a key by 1',
                        },
                        {
                            name: 'DECRBY',
                            value: 'decrby',
                            description: 'Decrement a key by amount',
                            action: 'Decrement a key by amount',
                        },
                        {
                            name: 'DEL',
                            value: 'del',
                            description: 'Delete one or more keys',
                            action: 'Delete one or more keys',
                        },
                        {
                            name: 'EXISTS',
                            value: 'exists',
                            description: 'Check if key(s) exist',
                            action: 'Check if key s exist',
                        },
                        {
                            name: 'EXPIRE',
                            value: 'expire',
                            description: 'Set key expiration in seconds',
                            action: 'Set key expiration in seconds',
                        },
                        {
                            name: 'GET',
                            value: 'get',
                            description: 'Get the value of a key',
                            action: 'Get the value of a key',
                        },
                        {
                            name: 'HDEL',
                            value: 'hdel',
                            description: 'Delete hash fields',
                            action: 'Delete hash fields',
                        },
                        {
                            name: 'HEXISTS',
                            value: 'hexists',
                            description: 'Check if hash field exists',
                            action: 'Check if hash field exists',
                        },
                        {
                            name: 'HGET',
                            value: 'hget',
                            description: 'Get field value(s) from a Redis hash',
                            action: 'Get field value s from a redis hash',
                        },
                        {
                            name: 'HINCRBY',
                            value: 'hincrby',
                            description: 'Increment hash field by integer',
                            action: 'Increment hash field by integer',
                        },
                        {
                            name: 'HKEYS',
                            value: 'hkeys',
                            description: 'Get all hash field names',
                            action: 'Get all hash field names',
                        },
                        {
                            name: 'HLEN',
                            value: 'hlen',
                            description: 'Get number of fields in hash',
                            action: 'Get number of fields in hash',
                        },
                        {
                            name: 'HSET',
                            value: 'hset',
                            description: 'Set field value(s) in a Redis hash',
                            action: 'Set field value s in a redis hash',
                        },
                        {
                            name: 'HVALS',
                            value: 'hvals',
                            description: 'Get all hash values',
                            action: 'Get all hash values',
                        },
                        {
                            name: 'INCR',
                            value: 'incr',
                            description: 'Increment a key by 1',
                            action: 'Increment a key by 1',
                        },
                        {
                            name: 'INCRBY',
                            value: 'incrby',
                            description: 'Increment a key by amount',
                            action: 'Increment a key by amount',
                        },
                        {
                            name: 'KEYS',
                            value: 'keys',
                            description: 'Find keys matching a pattern',
                            action: 'Find keys matching a pattern',
                        },
                        {
                            name: 'LINDEX',
                            value: 'lindex',
                            description: 'Get list element by index',
                            action: 'Get list element by index',
                        },
                        {
                            name: 'LINSERT',
                            value: 'linsert',
                            description: 'Insert element in list',
                            action: 'Insert element in list',
                        },
                        {
                            name: 'LLEN',
                            value: 'llen',
                            description: 'Get list length',
                            action: 'Get list length',
                        },
                        {
                            name: 'LRANGE',
                            value: 'lrange',
                            description: 'Get list elements in range',
                            action: 'Get list elements in range',
                        },
                        {
                            name: 'LSET',
                            value: 'lset',
                            description: 'Set list element by index',
                            action: 'Set list element by index',
                        },
                        {
                            name: 'LTRIM',
                            value: 'ltrim',
                            description: 'Trim list to range',
                            action: 'Trim list to range',
                        },
                        {
                            name: 'MGET',
                            value: 'mget',
                            description: 'Get multiple keys',
                            action: 'Get multiple keys',
                        },
                        {
                            name: 'MSET',
                            value: 'mset',
                            description: 'Set multiple keys',
                            action: 'Set multiple keys',
                        },
                        {
                            name: 'PERSIST',
                            value: 'persist',
                            description: 'Remove expiration from a key',
                            action: 'Remove expiration from a key',
                        },
                        {
                            name: 'RENAME',
                            value: 'rename',
                            description: 'Rename a key',
                            action: 'Rename a key',
                        },
                        {
                            name: 'SADD',
                            value: 'sadd',
                            description: 'Add members to set',
                            action: 'Add members to set',
                        },
                        {
                            name: 'SCAN',
                            value: 'scan',
                            description: 'Iterate over keys safely',
                            action: 'Iterate over keys safely',
                        },
                        {
                            name: 'SCARD',
                            value: 'scard',
                            description: 'Get set size',
                            action: 'Get set size',
                        },
                        {
                            name: 'SET',
                            value: 'set',
                            description: 'Set the value of a key',
                            action: 'Set the value of a key',
                        },
                        {
                            name: 'SISMEMBER',
                            value: 'sismember',
                            description: 'Check if member exists in set',
                            action: 'Check if member exists in set',
                        },
                        {
                            name: 'SMEMBERS',
                            value: 'smembers',
                            description: 'Get all set members',
                            action: 'Get all set members',
                        },
                        {
                            name: 'SPOP',
                            value: 'spop',
                            description: 'Remove and return random set member',
                            action: 'Remove and return random set member',
                        },
                        {
                            name: 'SREM',
                            value: 'srem',
                            description: 'Remove members from set',
                            action: 'Remove members from set',
                        },
                        {
                            name: 'TTL',
                            value: 'ttl',
                            description: 'Get time to live for a key',
                            action: 'Get time to live for a key',
                        },
                        {
                            name: 'TYPE',
                            value: 'type',
                            description: 'Get the data type of a key',
                            action: 'Get the data type of a key',
                        },
                        {
                            name: 'ZADD',
                            value: 'zadd',
                            description: 'Add members to sorted set',
                            action: 'Add members to sorted set',
                        },
                        {
                            name: 'ZCARD',
                            value: 'zcard',
                            description: 'Get sorted set size',
                            action: 'Get sorted set size',
                        },
                        {
                            name: 'ZRANGE',
                            value: 'zrange',
                            description: 'Get sorted set range by rank',
                            action: 'Get sorted set range by rank',
                        },
                        {
                            name: 'ZRANK',
                            value: 'zrank',
                            description: 'Get member rank in sorted set',
                            action: 'Get member rank in sorted set',
                        },
                        {
                            name: 'ZREM',
                            value: 'zrem',
                            description: 'Remove members from sorted set',
                            action: 'Remove members from sorted set',
                        },
                        {
                            name: 'ZSCORE',
                            value: 'zscore',
                            description: 'Get member score in sorted set',
                            action: 'Get member score in sorted set',
                        },
                    ],
                    default: 'get',
                },
                {
                    displayName: 'Key',
                    name: 'key',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: [
                                'del', 'exists', 'expire',  // Key
                                'set', 'get',  'incr', 'incrby', 'decr','decrby', 'append', // String 
                                'hdel', 'hexists', 'hget', 'hincrby', 'hkeys', 'hlen','hset', 'hvals', // Hash
                                'lindex','linsert','llen','lpop','lpush','lrange','lrem','lset','ltrim','rpop','rpush', // List
                                'sadd','scard','sismember','smembers','srem', // Set
                                'zadd','zcard','zcount','zincrby','zrange','zrangebylex','zrangebyscore',
                                'zrank','zrem','zremrangebylex','zremrangebyrank','zremrangebyscore',
                                'zrevrange','zrevrangebyscore','zrevrank','zscore',// Sorted Set
                            ],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Name of the Redis key',
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['set'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Value to set for the key',
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'number',
                    displayOptions: {
                        show: {
                            operation: ['hincrby'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'incr value',
                },
                {
                    displayName: 'Expire',
                    name: 'expire',
                    type: 'boolean',
                    displayOptions: {
                        show: {
                            operation: ['set','hset'],
                        },
                    },
                    default: false,
                    description: 'Whether to set a timeout on the key',
                },
                {
                    displayName: 'TTL',
                    name: 'ttl',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                    },
                    displayOptions: {
                        show: {
                            operation: ['set','hset'],
                            expire: [true],
                        },
                    },
                    default: 60,
                    description: 'Number of seconds before key expiration',
                },
                {
                    displayName: 'TTL',
                    name: 'ttl',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                    },
                    displayOptions: {
                        show: {
                            operation: ['expire'],
                        },
                    },
                    default: 60,
                    description: 'Number of seconds before key expiration',
                },
                {
                    displayName: 'Get Mode',
                    name: 'getMode',
                    type: 'options',
                    displayOptions: {
                        show: {
                            operation: ['hget'],
                        },
                    },
                    options: [
                        {
                            name: 'Single Field',
                            value: 'single',
                            description: 'Get value of a single field',
                        },
                        {
                            name: 'Multiple Fields',
                            value: 'multiple',
                            description: 'Get values of multiple fields',
                        },
                        {
                            name: 'All Fields',
                            value: 'all',
                            description: 'Get all field-value pairs',
                        },
                    ],
                    default: 'single',
                    description: 'How to retrieve data from the hash',
                },
                {
                    displayName: 'Field',
                    name: 'field',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['hget', 'hdel','hexists', 'hincrby',
                                 'hset'],
                            getMode: ['single'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Name of the field to get',
                },
                {
                    displayName: 'Fields',
                    name: 'fields',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['hget', 'hdel'],
                            getMode: ['multiple'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Comma-separated list of field names to get',
                },
                {
                    displayName: 'Set Mode',
                    name: 'setMode',
                    type: 'options',
                    displayOptions: {
                        show: {
                            operation: ['hset'],
                        },
                    },
                    options: [
                        {
                            name: 'Single Field',
                            value: 'single',
                            description: 'Set a single field-value pair',
                        },
                        {
                            name: 'Multiple Fields',
                            value: 'multiple',
                            description: 'Set multiple field-value pairs',
                        },
                        {
                            name: 'JSON Object',
                            value: 'json',
                            description: 'Set fields from a JSON object',
                        },
                    ],
                    default: 'single',
                    description: 'How to set data in the hash',
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['hset'],
                            setMode: ['single'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Value to set for the field',
                },
                {
                    displayName: 'Field-Value Pairs',
                    name: 'fieldValuePairs',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['hset'],
                            setMode: ['multiple'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'Field-value pairs in format: field1=value1,field2=value2',
                },
                {
                    displayName: 'JSON Data',
                    name: 'jsonData',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['hset'],
                            setMode: ['json'],
                        },
                    },
                    default: '{}',
                    required: true,
                    description: 'JSON object where keys become field names and values become field values',
                },
                {
                    displayName: 'Property Name',
                    name: 'propertyName',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: [
                                'del', 'exists', 'expire', // Key
                                'set', 'get', // String 
                                'hget', 'hincrby', 'hset', // Hash
                                'sadd','scard','sismember','smembers','srem', // Set
                                'zadd','zcard','zcount','zincrby','zrange','zrangebyscore',
                                'zrank','zrem','zremrangebyrank','zremrangebyscore',
                                'zrevrange','zrevrangebyscore','zrevrank','zscore',// Sorted Set
                            ],
                        },
                    },
                    default: 'result',
                    description: 'Name of the property to write received data to. Supports dot-notation.',
                },
                {
                    displayName: 'Member',
                    name: 'member',
                    type: 'string',
                    displayOptions: {
                        show: {
                            operation: ['zadd'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'member',
                },
                {
                    displayName: 'Score',
                    name: 'score',
                    type: 'float',
                    displayOptions: {
                        show: {
                            operation: ['zadd'],
                        },
                    },
                    default: '',
                    required: true,
                    description: 'member score',
                },
            ],
        };
        this.methods = {
            credentialTest: { redisConnectionTest },
        };
    }
    async execute() {
        const credentials = await this.getCredentials('redis');
        const client = setupRedisClient(credentials);
        try {
            await client.connect();
            await client.ping();
        }
        catch (error) {
            throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Failed to connect to Redis: ${error.message}`);
        }
        const operation = this.getNodeParameter('operation', 0);
        const items = this.getInputData();
        const returnItems = [];
        for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
            try {
                const item = {
                    json: {},
                    pairedItem: { item: itemIndex }
                };
                if (operation === 'get') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const propertyName = this.getNodeParameter('propertyName', itemIndex);
                    const result = await client.get(key);
                    item.json[propertyName] = result;
                }
                else if (operation === 'set') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const value = this.getNodeParameter('value', itemIndex);
                    const expire = this.getNodeParameter('expire', itemIndex, false);
                    const ttl = this.getNodeParameter('ttl', itemIndex, -1);
                    await client.set(key, value);
                    if (expire && ttl > 0) {
                        await client.expire(key, ttl);
                    }
                    item.json = items[itemIndex].json;
                }
                else if (operation === 'del') {
                    const key = this.getNodeParameter('key', itemIndex);
                    await client.del(key);
                    item.json = items[itemIndex].json;
                }
                else if (operation === 'expire') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const ttl = this.getNodeParameter('ttl', itemIndex, -1);
                    await client.expire(key,ttl);
                    item.json = items[itemIndex].json;
                }
                else if (operation === 'exists') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const propertyName = this.getNodeParameter('propertyName', itemIndex);
                    const result = await client.exists(key);
                    item.json[propertyName] = result;
                }
                else if (operation === 'ttl') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const propertyName = this.getNodeParameter('propertyName', itemIndex);
                    const options = this.getNodeParameter('options', itemIndex, {});
                    const result = await client.ttl(key);
                    if (options.dotNotation !== false) {
                        (0, set_1.default)(item.json, propertyName, result);
                    }
                    else {
                        item.json[propertyName] = result;
                    }
                }
                else if (operation === 'hincrby') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const field = this.getNodeParameter('field', itemIndex);
                    const value = this.getNodeParameter('value', itemIndex);
                    const result = await client.hincrby(key,field,value);
                    item.json[propertyName] = result;
                }
                else if (operation === 'hget') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const getMode = this.getNodeParameter('getMode', itemIndex);
                    const propertyName = this.getNodeParameter('propertyName', itemIndex);
                    const options = this.getNodeParameter('options', itemIndex, {});
                    let result;
                    if (getMode === 'single') {
                        const field = this.getNodeParameter('field', itemIndex);
                        result = await client.hGet(key, field);
                    }
                    else if (getMode === 'multiple') {
                        const fieldsStr = this.getNodeParameter('fields', itemIndex);
                        const fields = fieldsStr.split(',').map(f => f.trim()).filter(f => f);
                        result = await client.hmGet(key, fields);
                        const fieldObject = {};
                        fields.forEach((field, index) => {
                            fieldObject[field] = result[index];
                        });
                        result = fieldObject;
                    }
                    else if (getMode === 'all') {
                        result = await client.hGetAll(key);
                    }
                    if (options.dotNotation !== false) {
                        (0, set_1.default)(item.json, propertyName, result);
                    }
                    else {
                        item.json[propertyName] = result;
                    }
                }
                else if (operation === 'hset') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const setMode = this.getNodeParameter('setMode', itemIndex);
                    const expire = this.getNodeParameter('expire', itemIndex, false);
                    const ttl = this.getNodeParameter('ttl', itemIndex, -1);
                    if (setMode === 'single') {
                        const field = this.getNodeParameter('field', itemIndex);
                        const value = this.getNodeParameter('value', itemIndex);
                        await client.hSet(key, field, value);
                    }
                    else if (setMode === 'multiple') {
                        const fieldValuePairs = this.getNodeParameter('fieldValuePairs', itemIndex);
                        const pairs = fieldValuePairs.split(',').map(pair => pair.trim());
                        const fieldValueMap = {};
                        for (const pair of pairs) {
                            const [field, ...valueParts] = pair.split('=');
                            if (field && valueParts.length > 0) {
                                fieldValueMap[field.trim()] = valueParts.join('=').trim();
                            }
                        }
                        await client.hSet(key, fieldValueMap);
                    }
                    else if (setMode === 'json') {
                        const jsonDataStr = this.getNodeParameter('jsonData', itemIndex);
                        let jsonData;
                        try {
                            jsonData = JSON.parse(jsonDataStr);
                        }
                        catch (error) {
                            throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Invalid JSON data: ${error.message}`, { itemIndex });
                        }
                        const stringifiedData = {};
                        for (const [field, value] of Object.entries(jsonData)) {
                            stringifiedData[field] = typeof value === 'string' ? value : JSON.stringify(value);
                        }
                        await client.hSet(key, stringifiedData);
                    }
                    if (expire && ttl > 0) {
                        await client.expire(key, ttl);
                    }
                    item.json = items[itemIndex].json;
                }
                else if (operation === 'zadd') {
                    const key = this.getNodeParameter('key', itemIndex);
                    const member = this.getNodeParameter('member', itemIndex);
                    const score = this.getNodeParameter('score', itemIndex);
                    const result = await client.zAdd(key, {
                        score,
                        member,
                    });
                    item.json = items[propertyName] = result;
                }
                returnItems.push(item);
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnItems.push({
                        json: {
                            error: error.message,
                        },
                        pairedItem: {
                            item: itemIndex,
                        },
                    });
                    continue;
                }
                await client.quit();
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), error, { itemIndex });
            }
        }
        await client.quit();
        return [returnItems];
    }
}
exports.RedisExtended = RedisExtended;
//# sourceMappingURL=RedisExtended.node.js.map