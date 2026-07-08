import type { PageDomain, BaseEntity } from "../common";

/** 合同管理配置分页查询参数 */
export interface ContractQueryParams extends PageDomain {
  /** 老人ID */
  elderId?: number;
  /** 合同名称 */
  contractName?: string;
  /** 合同编号 */
  contractNumber?: string;
  /** 丙方手机号 */
  thirdPartyPhone?: string;
  /** 丙方姓名 */
  thirdPartyName?: string;
  /** 老人姓名 */
  elderName?: string;
  /** 开始时间 */
  startDate?: string;
  /** 结束时间 */
  endDate?: string;
  /** 状态 (0: 未生效, 1: 已生效, 2: 已过期, 3: 已失效) */
  status?: number;
  /** 签约日期 */
  signDate?: string;
  /** 创建时间 */
  createTime?: string;
}

/** 合同管理配置信息 */
export interface Contract extends BaseEntity {
  /** 主键ID */
  id?: number;
  /** 老人ID */
  elderId?: number;
  /** 合同名称 */
  contractName?: string;
  /** 合同编号 */
  contractNumber?: string;
  /** 协议地址（文件路径或URL） */
  agreementPath?: string;
  /** 丙方手机号 */
  thirdPartyPhone?: string;
  /** 丙方姓名 */
  thirdPartyName?: string;
  /** 老人姓名 */
  elderName?: string;
  /** 开始时间 */
  startDate?: string;
  /** 结束时间 */
  endDate?: string;
  /** 状态 (0: 未生效, 1: 已生效, 2: 已过期, 3: 已失效) */
  status?: number;
  /** 签约日期 */
  signDate?: string;
  /** 解除提交人 */
  terminationSubmitter?: string;
  /** 解除日期 */
  terminationDate?: string;
  /** 解除协议地址（文件路径或URL） */
  terminationAgreementPath?: string;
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
