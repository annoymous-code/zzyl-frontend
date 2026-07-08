import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, CheckinconfigQueryParams, CheckInConfig } from '@/types'

// 查询入住配置列表
export function listCheckinconfig(query: CheckinconfigQueryParams): Promise<TableDataInfo<CheckInConfig[]>> {
  return request({
    url: '/checkin/checkinconfig/list',
    method: 'get',
    params: query
  })
}

// 查询入住配置详细
export function getCheckinconfig(id: number): Promise<AjaxResult<CheckInConfig>> {
  return request({
    url: '/checkin/checkinconfig/' + id,
    method: 'get'
  })
}

// 新增入住配置
export function addCheckinconfig(data: CheckInConfig): Promise<AjaxResult> {
  return request({
    url: '/checkin/checkinconfig',
    method: 'post',
    data: data
  })
}

// 修改入住配置
export function updateCheckinconfig(data: CheckInConfig): Promise<AjaxResult> {
  return request({
    url: '/checkin/checkinconfig',
    method: 'put',
    data: data
  })
}

// 删除入住配置
export function delCheckinconfig(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/checkin/checkinconfig/' + id,
    method: 'delete'
  })
}


