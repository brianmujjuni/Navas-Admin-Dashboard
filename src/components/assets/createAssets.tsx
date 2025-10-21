import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { getCookie } from "../../services/UserService";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { createAsset } from "../../services/AssetsService";

interface createAssets {
  isModalOpen: boolean;
  onClose: () => void;
}

const formSchema = z.object({
  assetModal: z.string().min(1, "Asset Modal is required"),
  unitVendor: z.string().min(1, "Unit Vendor is required"),
  unitImei: z.string().min(1, "Unit IMEI is required"),
  client: z.string().min(1, "Client name is required"),
  serviceProvider: z.string().min(1, "Service provider is required"),
});

type FormData = z.infer<typeof formSchema>;
export default function createAssets({ isModalOpen, onClose }: createAssets) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      assetModal: "",
      unitVendor: "",
      unitImei: "",
      client: "MzE1MTA0NzM2NDA3NDU5ODkx",
      serviceProvider: getCookie("_stl_ggl_ctp") || "",
    },
  });

  const promptAssetCreation = async (data: FormData) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await onSubmit(data);
      }
    });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const response = await createAsset(
        data.assetModal,
        data.unitVendor,
        data.unitImei,
        data.client,
        data.serviceProvider
      );
      if (response) {
        toast("successfuly created asset", { type: "success" });
        clearForm();
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message || "An unknown error occurred"}`,
        icon: "error",
      });
    }
  };

  const clearForm = () => {
    reset({
      assetModal: "",
      unitVendor: "",
      unitImei: "",
      client: "MzE1MTA0NzM2NDA3NDU5ODkx",
      serviceProvider: getCookie("_stl_ggl_ctp") || "",
    });
  };

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Create Asset</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3">
          <Form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(promptAssetCreation)(e);
            }}
          >
            <Row md={12}>
              <Col md={6}>
                <Form.Group controlId="formUnitVendor">
                  <Form.Label>Unit Modal</Form.Label>
                  <Form.Select
                    aria-label="Unit Vendor select"
                    required
                    isInvalid={!!errors.assetModal}
                    {...register("assetModal")}
                  >
                    <option value="default_value" data-select2-id="3">
                      Choose Asset Model
                    </option>

                    <optgroup label="Concox Hardware">
                      <option value="wetrack2">WeTrack2</option>
                      <option value="wetrack_lite">WeTrack Lite</option>
                    </optgroup>
                    <optgroup label="Xirgo-Global Hardware">
                      <option value="fms_500_one">FMS-500 One</option>
                      <option value="fms_500_stcan">FMS-500 STCAN</option>
                      <option value="fms_500_light">FMS-500 Light</option>
                    </optgroup>
                    <optgroup label="Teltonika Hardware">
                      <option value="fmb_130">FMB-130</option>
                      <option value="fmb_920">FMB-920</option>
                      <option value="fmc_130">FMC-130</option>
                      <option value="fmc_234">FMC-234</option>
                      <option value="ftc_881">FTC-881</option>
                      <option value="ftc_921">FTC-921</option>
                      <option value="ftc_961">FTC-961</option>
                      <option value="tat_141">TAT-141</option>
                      <option value="tat_240">TAT-240</option>
                      <option value="fmc_150">FMC-150</option>
                      <option value="fmc_650">FMC-650</option>
                      <option value="fmc_920">FMC-920</option>
                      <option value="all_can_300">ALL CAN-300</option>
                      <option value="ecan_02">ECAN-02</option>
                      <option value="fmb_001">FMB-001</option>
                      <option value="fmb_003">FMB-003</option>
                      <option value="fmb_010">FMB-010</option>
                      <option value="fmb_020">FMB-020</option>
                      <option value="fmb_110">FMB-110</option>
                      <option value="fmb_120">FMB-120</option>
                      <option value="fmb_122">FMB-122</option>
                      <option value="fmb_125">FMB-125</option>
                      <option value="fmb_140">FMB-140</option>
                      <option value="fmb_150">FMB-150</option>
                      <option value="fmb_202">FMB-202</option>
                      <option value="fmb_204">FMB-204</option>
                      <option value="fmb_209">FMB-209</option>
                      <option value="fmb_225">FMB-225</option>
                      <option value="fmb_230">FMB-230</option>
                      <option value="fmb_240">FMB-240</option>
                      <option value="fmb_641">FMB-641</option>
                      <option value="fmb_900">FMB-900</option>
                      <option value="fmb_910">FMB-910</option>
                      <option value="fmb_930">FMB-930</option>
                      <option value="fmb_965">FMB-965</option>
                      <option value="fmc_003">FMC-003</option>
                      <option value="fmc_125">FMC-125</option>
                      <option value="fmc_13a">FMC-13A</option>
                      <option value="fmc_225">FMB-225</option>
                      <option value="fmc_230">FMC-230</option>
                      <option value="fmc_800">FMC-800</option>
                      <option value="fmc_880">FMC-880</option>
                      <option value="fmm_003">FMM-003</option>
                      <option value="fmm_00a">FMM-00A</option>
                      <option value="fmm_125">FMM-125</option>
                      <option value="fmm_130">FMM-130</option>
                      <option value="fmm_13a">FMM-13A</option>
                      <option value="fmm_150">FMM-150</option>
                      <option value="fmm_230">FMB-230</option>
                      <option value="fmm_650">FMM-650</option>
                      <option value="fmm_800">FMM-800</option>
                      <option value="fmm_80a">FMM-80A</option>
                      <option value="fmm_880">FMM-880</option>
                      <option value="fmm_920">FMM-920</option>
                      <option value="fmt_100">FMT-100</option>
                      <option value="tat_140">TAT-140</option>
                      <option value="tft_100">TFT-100</option>
                    </optgroup>
                    <optgroup label="Other Devices">
                      <option value="gt06n-device">
                        GT06N Protocol Device
                      </option>
                       <option value="et01">
                        ET01
                      </option>
                    </optgroup>
                    {/* Add more vendors as needed */}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.assetModal?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="formUnitVendor">
                  <Form.Label>Unit Vendor</Form.Label>
                  <Form.Select
                    aria-label="Unit Vendor select"
                    required
                    isInvalid={!!errors.unitVendor}
                    {...register("unitVendor")}
                  >
                    <option value="">Choose Vendor</option>
                    <option value="concox">Concox</option>
                    <option value="teltonika">Teltonika</option>
                    <option value="other">GT06N Manfacturer</option>
                    <option value="xirgo_global">Xirgo Global</option>
                    <option value="king sword">King Sword</option>
                    {/* Add more vendors as needed */}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.unitVendor?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Unit IMEI</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Unit IMEI"
                    required
                    isInvalid={!!errors.unitImei}
                    {...register("unitImei")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.unitImei?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Client</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Client"
                    required
                    isInvalid={!!errors.client}
                    {...register("client")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.client?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={12}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Service Provider</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Service Provider"
                    disabled
                    required
                    value={getCookie("_stl_ggl_ctp") || ""}
                    isInvalid={!!errors.serviceProvider}
                    {...register("serviceProvider")}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col className="d-flex justify-content-end">
                <Button className="m-2 p-2" onClick={onClose}>
                  {" "}
                  {/* Added onClick handler */}
                  Close
                </Button>
                <Button type="submit" className="m-2 p-2" disabled={!isValid}>
                  Submit
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </Modal.Body>
    </Modal>
  );
}
