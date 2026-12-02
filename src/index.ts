import pkg from '../package.json';

/** Package version, inlined from package.json at build time. */
export const VERSION: string = pkg.version;

export { createApi } from './core/create-api';
export type { Api, NoTables, TableTypes, TablesMap } from './core/create-api';
export type { FnOptions } from './core/fn';
export type { Keys } from './core/keys';

export { SpApiError, errorFromResponse, isConflict, isSpApiError, transportError } from './core/errors';
export type { ErrorContext, SpErrorCode } from './core/errors';
export type { LogEntry, LogMode, LogOption, RequestLogger } from './core/log-types';
export { serializeFilters, serializeQuery } from './core/serialize';
export { changedFields } from './core/changed-fields';
export type {
  AggregateRow,
  AggregateSpec,
  Condition,
  FilterQuery,
  FilterSerializeOptions,
  Modifier,
  Operator,
  OperandValue,
  OperatorMap,
  Query,
  Scalar,
  SelectItem,
  SerializeOptions,
  Where,
} from './core/query-types';
export { createRequester } from './core/request';
export type { ApiAuth, ApiConfig, ApiResult, RequestOptions, RetryConfig } from './core/request';
export { buildPage, createCursorPagination } from './core/page';
export type { CursorPagination, CursorPaginationOptions } from './core/page';
export { makeTable } from './core/table';
export type { CallOptions, Page, RestoreResult, Table, TableCore, UpdateOptions } from './core/table';
