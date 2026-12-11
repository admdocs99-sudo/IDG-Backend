<template>
    <div
        class="modal fade"
        id="STUDENT-MODAL"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
    >
        <div class="modal-dialog modal-xl">
            <form>
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Student Management</h5>
                        <button
                            type="button"
                            class="btn-close"
                            aria-label="Close"
                            @click="hideModal"
                        ></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="row">
                                    <div class="col-lg-3"></div>
                                    <div class="col-lg-9">
                                        <div class="row">
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Name (Khmer)</label
                                                >
                                                <input
                                                    v-model="studentObj.name_kh"
                                                    type="text"
                                                    class="form-control"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.name_kh,
                                                    }"
                                                />
                                                <div class="invalid-feedback">
                                                    {{ studentErrObj.name_kh }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Name (Latin)</label
                                                >
                                                <input
                                                    v-model="studentObj.name_en"
                                                    type="text"
                                                    class="form-control"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.name_en,
                                                    }"
                                                />
                                                <div class="invalid-feedback">
                                                    {{ studentErrObj.name_en }}
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Date of Birth</label
                                                >
                                                <VueDatePicker
                                                    v-model="studentObj.dob"
                                                    :formats="{
                                                        input: 'dd-MM-yyyy',
                                                    }"
                                                    model-type="dd-MM-yyyy"
                                                    :time-config="{
                                                        enableTimePicker: false,
                                                    }"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.dob,
                                                    }"
                                                />
                                                <div
                                                    class="invalid-feedback"
                                                    :class="{
                                                        'd-block':
                                                            !!studentErrObj.dob,
                                                    }"
                                                >
                                                    {{ studentErrObj.dob }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Phone Number</label
                                                >
                                                <div class="input-group">
                                                    <input
                                                        v-model="
                                                            studentObj.phone
                                                        "
                                                        type="text"
                                                        class="form-control"
                                                        :class="{
                                                            'is-invalid':
                                                                !!studentErrObj.phone,
                                                        }"
                                                    />
                                                    <span
                                                        class="input-group-text"
                                                    >
                                                        <i
                                                            class="fas fa-phone"
                                                        ></i>
                                                    </span>
                                                    <div
                                                        class="invalid-feedback"
                                                    >
                                                        {{
                                                            studentErrObj.phone
                                                        }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer justify-content-between">
                        <button
                            type="button"
                            class="btn btn-secondary"
                            @click="hideModal"
                        >
                            Cancel
                        </button>
                        <button type="submit" class="btn btn-primary">
                            Save
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { reactive, onMounted } from "vue";
import { VueDatePicker } from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import { showBsModal, hideBsModal } from "@/functions/modal";

const studentObj = reactive({
    id: null,
    name_en: "",
    name_kh: "",
    dob: "",
    home_no: "",
    street_no: "",
    phone: "",
    photo: "",
    gender_id: 1,
    nationality_id: 1,
    ethnicity_id: 1,
    religion_id: 1,
    pob_province_id: null,
    pob_district_id: null,
    pob_commune_id: null,
    pob_village_id: null,
    por_province_id: null,
    por_district_id: null,
    por_commune_id: null,
    por_village_id: null,
});
const studentErrObj = reactive({
    name_en: "",
    name_kh: "",
    dob: "",
    home_no: "",
    street_no: "",
    phone: "",
    photo: "",
    gender_id: "",
    nationality_id: "",
    ethnicity_id: "",
    religion_id: "",
    pob_province_id: "",
    pob_district_id: "",
    pob_commune_id: "",
    pob_village_id: "",
    por_province_id: "",
    por_district_id: "",
    por_commune_id: "",
    por_village_id: "",
});

const defaultStudentObj = JSON.parse(JSON.stringify(studentObj));
const defaultStudentErrObj = JSON.parse(JSON.stringify(studentErrObj));

function resetAllState() {
    Object.assign(studentObj, defaultStudentObj);
    Object.assign(studentErrObj, defaultStudentErrObj);
}

onMounted(async () => {
    document
        .getElementById("STUDENT-MODAL")
        ?.addEventListener("hide.bs.modal", resetAllState);
});

const showModal = () => showBsModal("#STUDENT-MODAL");
const hideModal = () => hideBsModal("#STUDENT-MODAL");

defineExpose({
    showModal,
    hideModal,
});
</script>
