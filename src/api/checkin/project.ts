import request from '@/utils/request'
import type { AjaxResult, TableDataInfo, ProjectQueryParams, CheckIn } from '@/types'

// 查询入住办理列表
export function listProject(query: ProjectQueryParams): Promise<TableDataInfo<CheckIn[]>> {
  return request({
    url: '/checkin/project/list',
    method: 'get',
    params: query
  })
}

// 查询入住办理详细
export function getProject(id: number): Promise<AjaxResult<CheckIn>> {
  return request({
    url: '/checkin/project/' + id,
    method: 'get'
  })
}

// 新增入住办理
export function addProject(data: CheckIn): Promise<AjaxResult> {
  return request({
    url: '/checkin/project',
    method: 'post',
    data: data
  })
}

// 修改入住办理
export function updateProject(data: CheckIn): Promise<AjaxResult> {
  return request({
    url: '/checkin/project',
    method: 'put',
    data: data
  })
}

// 删除入住办理
export function delProject(id: number | number[]): Promise<AjaxResult> {
  return request({
    url: '/checkin/project/' + id,
    method: 'delete'
  })
}


