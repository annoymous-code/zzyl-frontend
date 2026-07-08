/**
 * API 类型统一导出
 */
....

// 防止覆盖，需手动追加下面代码到index.ts文件中，追加好后此文件可删除

// checkin 模块
export * from "./checkin/contract";
export * from "./checkin/project";
export * from "./checkin/checkinconfig";