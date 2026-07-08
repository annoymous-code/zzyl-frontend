import type { PageDomain, BaseEntity } from "../common";

/** 入住办理配置分页查询参数 */
export interface ProjectQueryParams extends PageDomain {
  /** 老人姓名 */
  elderName?: string;
  /** 身份证号 */
  idCardNo?: string;
  /** 入住开始时间 */
  startDate?: string;
  /** 入住结束时间 */
  endDate?: string;
  /** 护理等级名称 */
  nursingLevelName?: string;
  /** 状态 (0: 已入住, 1: 已退住) */
  status?: number;
  /** 创建时间 */
  createTime?: string;
}

/** 入住办理配置信息 */
export interface CheckIn extends BaseEntity {
  /** 主键ID */
  id?: number;
  /** 老人姓名 */
  elderName?: string;
  /** 老人ID */
  elderId?: number;
  /** 身份证号 */
  idCardNo?: string;
  /** 入住开始时间 */
  startDate?: string;
  /** 入住结束时间 */
  endDate?: string;
  /** 护理等级名称 */
  nursingLevelName?: string;
  /** 入住床位 */
  bedNumber?: string;
  /** 状态 (0: 已入住, 1: 已退住) */
  status?: number;
  /** 排序编号 */
  sortOrder?: number;
  /** 创建时间 */
  createTime?: string;
  /** 修改时间 */
  updateTime?: string;
  /** 创建人 */
  createBy?: string;
  /** 修改人 */
  updateBy?: string;
  /** 备注 */
  remark?: string;
}
