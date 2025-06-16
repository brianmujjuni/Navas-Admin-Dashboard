import customAxios from "../custom-axios";
import { getCookie } from "./UserService";
import { formartDate, formartDate2 } from "./utilities/Utilities";

export async function getClients() {
  try {
    const response = await customAxios.get("clients/all");
    if (response.data) {
      return response.data;
    } else {
      throw Error("Failed to get clients");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      // console.log('......',(error as any).response.data.message);
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getDevicesByClient(clientId: any) {
  //   if (clientId.length !== 0) {
  try {
    const response = await customAxios.get(
      `devices/configured/${clientId}/client`
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to get devices");
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
  //   }
}

export async function getDevicesReports(
  clientId: string,
  devices: Array<any>,
  startDate: string,
  endDate: string,
  exportType: string,
  reportType: string
) {
  //overspeeding report
  if (reportType === "overspeeding") {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate2(startDate),
        end_date: formartDate2(endDate),
        origin_user: clientId,
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/overspeeding/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get overspeeding reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/overspeeding/pdf",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get overspeeding reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    }
  }

  //trips report
  if (reportType === "trips") {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate(startDate),
        end_date: formartDate(endDate),
        origin_user: clientId,
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/trips/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get trips reports");
        }
      } catch (error) {
        throw Error(`err: ${(error as any).message}`);
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/trips/pdf",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get trips reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
        // throw Error(`err: ${(error as any).message}`);
      }
    }
  }
  //geozone
  if (reportType === "geozone") {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate2(startDate),
        end_date: formartDate2(endDate),
        origin_user: clientId,
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/geozone/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get geozone reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/geozone/pdf",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get geozone reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    }
  }

  //state report
  if (
    reportType === "IGNITION_ON" ||
    reportType === "IDILING" ||
    reportType === "PARKING"
  ) {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate(startDate),
        end_date: formartDate(endDate),
        origin_user: clientId,
        report_state: reportType,
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/state/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get state reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/state/pdf",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get state reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    }
  }
  //get fuel reports
  if (reportType === "fuel_consumption") {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate(startDate),
        end_date: formartDate(endDate),
        origin_user: clientId,
        report_state: "IGNITION_ON",
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/fuel/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get state reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/fuel/pdf",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get state reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    }
  }

  //get nigthdriving report
  if (reportType === "night_driving") {
    const reportData = {
      data: {
        report_devices: devices,
        start_date: formartDate2(startDate),
        end_date: formartDate2(endDate),
        origin_user: clientId,
      },
    };
    if (exportType === "excel") {
      try {
        const response = await customAxios.post(
          "data-house/reports/night-driving/excel",
          reportData
        );
        if (response) {
          return response.data;
        } else {
          throw Error("Failed to get night driving reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    } else if (exportType === "pdf") {
      try {
        const response = await customAxios.post(
          "data-house/reports/night-driving/pdf",
          reportData
        );
        if (response) {
          return response;
        } else {
          throw Error("Failed to get night driving reports");
        }
      } catch (error) {
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
      }
    }
  }
}

export async function getUserDownloadableReports() {
  const clientId = getCookie("_stl_ggl_ctc");

  const reportType = "trips";
  try {
    const response = await customAxios.get(
      `data-stream/reports/${clientId}/${reportType}/list`
    );
    if (response) {
      return response.data;
    } else {
      throw Error("Failed to get reports");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getUserDownloadableReportsByType(reportType: string) {
  const clientId = getCookie("_stl_ggl_ctc");

  try {
    const response = await customAxios.get(
      `data-stream/reports/${clientId}/${reportType}/list`
    );
    if (response) {
      return response.data;
    } else {
      throw Error("Failed to get reports");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
