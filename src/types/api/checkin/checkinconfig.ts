import type { PageDomain, BaseEntity } from "../common";

/** 入住配置配置分页查询参数 */
export interface CheckinconfigQueryParams extends PageDomain {
  /** 入住表ID */
  checkInId?: number;
  /** 护理等级名称 */
  nursingLevelName?: string;
  /** 费用开始时间 */
  feeStartDate?: string;
  /** 费用结束时间 */
  feeEndDate?: string;
  /** 创建时间 */
  createTime?: string;
}

/** 入住配置配置信息 */
export interface CheckInConfig extends BaseEntity {
  /** 主键ID */
  id?: number;
  /** 入住表ID */
  checkInId?: number;
  /** 护理等级ID */
  nursingLevelId?: number;
  /** 护理等级名称 */
  nursingLevelName?: string;
  /** 费用开始时间 */
  feeStartDate?: string;
  /** 费用结束时间 */
  feeEndDate?: string;
  /** 押金（元） */
  deposit?: string;
  /** 护理费用（元/月） */
  nursingFee?: string;
  /** 床位费用（元/月） */
  bedFee?: string;
  /** 医保支付（元/月） */
  insurancePayment?: string;
  /** 政府补贴（元/月） */
  governmentSubsidy?: string;
  /** 其他费用（元/月） */
  otherFees?: string;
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
