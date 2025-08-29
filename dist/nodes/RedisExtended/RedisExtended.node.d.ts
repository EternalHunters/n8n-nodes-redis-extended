import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription, ICredentialsDecrypted, INodeCredentialTestResult, ICredentialTestFunctions } from 'n8n-workflow';
declare function redisConnectionTest(this: ICredentialTestFunctions, credential: ICredentialsDecrypted): Promise<INodeCredentialTestResult>;
export declare class RedisExtended implements INodeType {
    description: INodeTypeDescription;
    methods: {
        credentialTest: {
            redisConnectionTest: typeof redisConnectionTest;
        };
    };
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
export {};