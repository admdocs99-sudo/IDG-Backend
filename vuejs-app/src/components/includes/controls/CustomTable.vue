<template>
    <div class="card">
        <div class="card-header">
            <div class="d-flex justify-content-between align-items-center">
                <h3 class="card-title my-auto">{{ props.title }}</h3>
                <div class="d-flex justify-content-end">
                    <div class="card-tools">
                        <div class="input-group">
                            <input
                                v-model="filter"
                                type="text"
                                class="form-control"
                                placeholder="Search"
                                aria-label="Search table"
                            />
                            <button
                                class="btn btn-outline-secondary"
                                type="button"
                                aria-label="Search"
                            >
                                <i class="fas fa-search"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card-body table-responsive p-0">
            <table
                class="text-nowrap align-middle table table-bordered table-hover mb-0"
            >
                <thead class="text-center">
                    <tr
                        v-for="headerGroup in table.getHeaderGroups()"
                        :key="headerGroup.id"
                    >
                        <th
                            v-for="header in headerGroup.headers"
                            :key="header.id"
                            role="button"
                            @click="header.column.getToggleSortingHandler()?.($event)"
                        >
                            <FlexRender
                                :render="header.column.columnDef.header"
                                :props="header.getContext()"
                            />
                            {{
                                { asc: " ↓", desc: " ↑" }[
                                    header.column.getIsSorted()
                                ]
                            }}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in table.getRowModel().rows" :key="row.id">
                        <td
                            v-for="cell in row.getVisibleCells()"
                            :key="cell.id"
                        >
                            <FlexRender
                                :render="cell.column.columnDef.cell"
                                :props="cell.getContext()"
                            />
                        </td>
                    </tr>
                    <tr v-if="table.getRowModel().rows.length === 0">
                        <td
                            :colspan="table.getAllColumns().length"
                            class="py-5 text-center text-secondary"
                        >
                            <i class="fas fa-inbox fa-2x d-block mb-2"></i>
                            No records found
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="card-footer clearfix">
            <div class="row align-items-center">
                <div class="col-md text-nowrap mb-2 mb-md-0">
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="col-auto my-auto">
                            <span>
                                Page
                                {{ table.getState().pagination.pageIndex + 1 }}
                                of {{ Math.max(table.getPageCount(), 1) }} -
                                {{ table.getFilteredRowModel().rows.length }}
                                {{
                                    table.getFilteredRowModel().rows.length !==
                                    1
                                        ? "results"
                                        : "result"
                                }}
                            </span>
                        </div>
                        <div class="col-auto">
                            <div class="input-group">
                                <span class="input-group-text">Show</span>
                                <select
                                    v-model="pageSize"
                                    class="form-select"
                                >
                                    <option
                                        v-for="size in [5, 10, 25, 50, 100, 250]"
                                        :key="size"
                                        :value="size"
                                    >
                                        {{ size }}
                                    </option>
                                    <option
                                        :value="
                                            Math.max(
                                                table.getFilteredRowModel().rows
                                                    .length,
                                                1
                                            )
                                        "
                                    >
                                        Max
                                    </option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-auto">
                    <div class="d-flex justify-content-center">
                        <ul class="pagination mb-0">
                            <li class="page-item">
                                <a
                                    @click="table.setPageIndex(0)"
                                    role="button"
                                    tabindex="0"
                                    class="page-link"
                                    ><i class="fas fa-angle-double-left"></i
                                ></a>
                            </li>
                            <li class="page-item">
                                <a
                                    @click="table.previousPage()"
                                    role="button"
                                    tabindex="0"
                                    class="page-link"
                                    ><i class="fas fa-angle-left"></i
                                ></a>
                            </li>

                            <template v-if="table.getPageCount() > 0">
                                <li
                                    v-for="index in table.getPageCount()"
                                    :key="index"
                                    class="page-item"
                                    :class="{
                                        active:
                                            index - 1 ===
                                            table.getState().pagination
                                                .pageIndex,
                                    }"
                                >
                                    <a
                                        @click="table.setPageIndex(index - 1)"
                                        role="button"
                                        tabindex="0"
                                        class="page-link"
                                        >{{ index }}</a
                                    >
                                </li>
                            </template>

                            <li class="page-item">
                                <a
                                    @click="table.nextPage()"
                                    role="button"
                                    tabindex="0"
                                    class="page-link"
                                    ><i class="fas fa-angle-right"></i
                                ></a>
                            </li>
                            <li class="page-item">
                                <a
                                    @click="
                                        table.setPageIndex(
                                            Math.max(
                                                table.getPageCount() - 1,
                                                0
                                            )
                                        )
                                    "
                                    role="button"
                                    tabindex="0"
                                    class="page-link"
                                    ><i class="fas fa-angle-double-right"></i
                                ></a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { computed, ref, watch } from "vue";
import {
    useVueTable,
    FlexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
} from "@tanstack/vue-table";

const props = defineProps({
    title: String,
    data: Array,
    columns: Array,
    maxSize: {
        type: Boolean,
        default: false,
    },
});

const filter = ref("");
const sorting = ref([]);
const pagination = ref({
    pageIndex: 0,
    pageSize: props.maxSize ? Math.max(props.data?.length || 10, 1) : 10,
});

const pageSize = computed({
    get: () => pagination.value.pageSize,
    set: (value) => {
        pagination.value = { pageIndex: 0, pageSize: value };
    },
});

const table = useVueTable({
    get data() {
        return props.data || [];
    },
    get columns() {
        return props.columns || [];
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
        get sorting() {
            return sorting.value;
        },
        get globalFilter() {
            return filter.value;
        },
        get pagination() {
            return pagination.value;
        },
    },
    onSortingChange: (updater) => {
        sorting.value =
            typeof updater === "function" ? updater(sorting.value) : updater;
    },
    onPaginationChange: (updater) => {
        pagination.value =
            typeof updater === "function"
                ? updater(pagination.value)
                : updater;
    },
});

watch(
    () => props.data,
    (newData) => {
        pagination.value = {
            pageIndex: 0,
            pageSize: props.maxSize
                ? Math.max(newData?.length || 10, 1)
                : pagination.value.pageSize,
        };
    }
);
</script>
