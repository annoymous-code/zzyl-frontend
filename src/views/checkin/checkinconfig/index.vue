<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="入住表ID" prop="checkInId">
        <el-input
          v-model="queryParams.checkInId"
          placeholder="请输入入住表ID"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="护理等级名称" prop="nursingLevelName">
        <el-input
          v-model="queryParams.nursingLevelName"
          placeholder="请输入护理等级名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="费用开始时间" style="width: 308px">
        <el-date-picker
          v-model="daterangeFeeStartDate"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="费用结束时间" style="width: 308px">
        <el-date-picker
          v-model="daterangeFeeEndDate"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['checkin:checkinconfig:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['checkin:checkinconfig:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['checkin:checkinconfig:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['checkin:checkinconfig:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="checkinconfigList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="入住表ID" align="center" prop="checkInId" />
      <el-table-column label="护理等级名称" align="center" prop="nursingLevelName" />
      
      
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="View" @click="handleViewData(scope.row)" v-hasPermi="['checkin:checkinconfig:query']">详情</el-button>
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['checkin:checkinconfig:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['checkin:checkinconfig:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 入住配置详情抽屉 -->
    <checkinconfig-view-drawer ref="checkinconfigViewRef" />
    <!-- 添加或修改入住配置对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="checkinconfigRef" :model="form" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="入住表ID" prop="checkInId">
              <el-input v-model="form.checkInId" placeholder="请输入入住表ID" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="护理等级ID" prop="nursingLevelId">
              <el-input v-model="form.nursingLevelId" placeholder="请输入护理等级ID" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="护理等级名称" prop="nursingLevelName">
              <el-input v-model="form.nursingLevelName" placeholder="请输入护理等级名称" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="费用开始时间" prop="feeStartDate">
              <el-date-picker clearable
                v-model="form.feeStartDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择费用开始时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="费用结束时间" prop="feeEndDate">
              <el-date-picker clearable
                v-model="form.feeEndDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择费用结束时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="押金" prop="deposit">
              <el-input v-model="form.deposit" placeholder="请输入押金" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="护理费用" prop="nursingFee">
              <el-input v-model="form.nursingFee" placeholder="请输入护理费用" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="床位费用" prop="bedFee">
              <el-input v-model="form.bedFee" placeholder="请输入床位费用" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="医保支付" prop="insurancePayment">
              <el-input v-model="form.insurancePayment" placeholder="请输入医保支付" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="政府补贴" prop="governmentSubsidy">
              <el-input v-model="form.governmentSubsidy" placeholder="请输入政府补贴" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="其他费用" prop="otherFees">
              <el-input v-model="form.otherFees" placeholder="请输入其他费用" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="Checkinconfig">
import type { CheckInConfig, CheckinconfigQueryParams } from "@/types/api/checkin/checkinconfig"
import { listCheckinconfig, getCheckinconfig, delCheckinconfig, addCheckinconfig, updateCheckinconfig } from "@/api/checkin/checkinconfig"
import CheckinconfigViewDrawer from "./view.vue"

const { proxy } = getCurrentInstance()

const checkinconfigList = ref<CheckInConfig[]>([])
const open = ref<boolean>(false)
const loading = ref<boolean>(true)
const showSearch = ref<boolean>(true)
const ids = ref<number[]>([])
const single = ref<boolean>(true)
const multiple = ref<boolean>(true)
const total = ref<number>(0)
const title = ref<string>("")
const daterangeFeeStartDate = ref<string[]>([])
const daterangeFeeEndDate = ref<string[]>([])
const daterangeCreateTime = ref<string[]>([])

const data = reactive({
  form: {} as CheckInConfig,
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    checkInId: undefined,
    nursingLevelName: undefined,
    feeStartDate: undefined,
    feeEndDate: undefined,
    createTime: undefined,
  } as CheckinconfigQueryParams,
  rules: {
    checkInId: [
      { required: true, message: "入住表ID不能为空", trigger: "blur" }
    ],
    nursingLevelId: [
      { required: true, message: "护理等级ID不能为空", trigger: "blur" }
    ],
    nursingLevelName: [
      { required: true, message: "护理等级名称不能为空", trigger: "blur" }
    ],
    feeStartDate: [
      { required: true, message: "费用开始时间不能为空", trigger: "blur" }
    ],
    deposit: [
      { required: true, message: "押金不能为空", trigger: "blur" }
    ],
    nursingFee: [
      { required: true, message: "护理费用不能为空", trigger: "blur" }
    ],
    bedFee: [
      { required: true, message: "床位费用不能为空", trigger: "blur" }
    ],
    insurancePayment: [
      { required: true, message: "医保支付不能为空", trigger: "blur" }
    ],
    governmentSubsidy: [
      { required: true, message: "政府补贴不能为空", trigger: "blur" }
    ],
    otherFees: [
      { required: true, message: "其他费用不能为空", trigger: "blur" }
    ],
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询入住配置列表 */
function getList() {
  loading.value = true
  queryParams.value.params = {}
  if (null != daterangeFeeStartDate.value && '' != daterangeFeeStartDate.value) {
    queryParams.value.params["beginFeeStartDate"] = daterangeFeeStartDate.value[0]
    queryParams.value.params["endFeeStartDate"] = daterangeFeeStartDate.value[1]
  }
  if (null != daterangeFeeEndDate.value && '' != daterangeFeeEndDate.value) {
    queryParams.value.params["beginFeeEndDate"] = daterangeFeeEndDate.value[0]
    queryParams.value.params["endFeeEndDate"] = daterangeFeeEndDate.value[1]
  }
  if (null != daterangeCreateTime.value && '' != daterangeCreateTime.value) {
    queryParams.value.params["beginCreateTime"] = daterangeCreateTime.value[0]
    queryParams.value.params["endCreateTime"] = daterangeCreateTime.value[1]
  }
  listCheckinconfig(queryParams.value).then(response => {
    checkinconfigList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}

/** 表单重置 */
function reset() {
  form.value = {
    id: null,
    checkInId: null,
    nursingLevelId: null,
    nursingLevelName: null,
    feeStartDate: null,
    feeEndDate: null,
    deposit: null,
    nursingFee: null,
    bedFee: null,
    insurancePayment: null,
    governmentSubsidy: null,
    otherFees: null,
    sortOrder: null,
    createTime: null,
    updateTime: null,
    createBy: null,
    updateBy: null,
    remark: null
  }
  proxy.resetForm("checkinconfigRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  daterangeFeeStartDate.value = []
  daterangeFeeEndDate.value = []
  daterangeCreateTime.value = []
  proxy.resetForm("queryRef")
  handleQuery()
}

/** 多选框选中数据 */
function handleSelectionChange(selection: CheckInConfig[]) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = "添加入住配置"
}

/** 修改按钮操作 */
function handleUpdate(row: CheckInConfig) {
  reset()
  const _id = row.id || ids.value[0]
  getCheckinconfig(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改入住配置"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["checkinconfigRef"].validate((valid: boolean) => {
    if (valid) {
      if (form.value.id != null) {
        updateCheckinconfig(form.value).then(() => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addCheckinconfig(form.value).then(() => {
          proxy.$modal.msgSuccess("新增成功")
          open.value = false
          getList()
        })
      }
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row: CheckInConfig) {
  const _ids = row.id || ids.value
  proxy.$modal.confirm('是否确认删除入住配置编号为"' + _ids + '"的数据项？').then(function() {
    return delCheckinconfig(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 详情按钮操作 */
function handleViewData(row: CheckInConfig) {
  proxy.$refs["checkinconfigViewRef"].open(row.id)
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('checkin/checkinconfig/export', {
    ...queryParams.value
  }, `checkinconfig_${new Date().getTime()}.xlsx`)
}

getList()
</script>
