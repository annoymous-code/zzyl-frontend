import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, ContractQueryParams, Contract } from '@/types'

// 查询合同管理列表
export function listContract(query: ContractQueryParams): Promise<TableDataInfo<Contract[]>> {
  return request({
    url: '/checkin/contract/list',
    method: 'get',
    params: query
  })
}

// 查询合同管理详细
export function getContract(id: number): Promise<AjaxResult<Contract>> {
  return request({
    url: '/checkin/contract/' + id,
    method: 'get'
  })
}

// 新增合同管理
export function addContract(data: Contract): Promise<AjaxResult> {
  return request({
    url: '/checkin/contract',
    method: 'post',
    data: data
  })
}

// 修改合同管理
export function updateContract(data: Contract): Promise<AjaxResult> {
  return request({
    url: '/checkin/contract',
    method: 'put',
    data: data
  })
}

// 删除合同管理
export function delContract(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/checkin/contract/' + id,
    method: 'delete'
  })
}


