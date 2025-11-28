// src/components/monitoring/Monitoring.tsx
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Container } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import Footer from "../../footer";
import SearchSystem from "../../search_system";
import { UnitList } from "./UnitList";
import { DeviceSidebar } from "./DeviceSideBar";
import { LiveMap } from "./LiveMap";
import { useDeviceStream } from "../../useDeviceStream";
import { Unit, DeviceData } from "./types";
import { deviceTokenPausePlay } from "../../services/tokenService";

const getCookie = (name: string) => {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
};

export default function Monitoring() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [deviceData, setDeviceData] = useState<DeviceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [tokenStates, setTokenStates] = useState<Record<string, boolean>>({});
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

  const { startStream, stopStream } = useDeviceStream(
    (data, unitName) => {
      setIsLoading(false);
      setDeviceData(data);
      console.log(`Data received for ${unitName}:`, data);
      const lat = parseFloat(data.data_latitude);
      const lng = parseFloat(data.data_longitude);
      if (!isNaN(lat) && !isNaN(lng)) {
        setPosition({ lat, lng });
      }
    },

    () => {
      setIsLoading(false);
      if(deviceData === null) {
        Swal.fire("Offline", "Device is not sending data", "warning");
      }
      // Swal.fire("Offline", "Device is not sending data", "warning");
    }
  );

   // Handle different status cases
      // if (res.status === "no_data") {
      //   setCanvasLoading(false);
      //   Swal.fire({
      //     icon: "error",
      //     title: "Device Offline",
      //     text: "The device is not sending any data yet",
      //   });
      //   if (eventSourceRef.current) {
      //     eventSourceRef.current.close();
      //     eventSourceRef.current = null;
      //   }
      //   return;
      // } else if (res.status === "heartbeat") {
      //   console.log(`Heartbeat received for ${UnitName}, no map update`);
      //   return; // Skip map/UI updates for heartbeat
      // } else if (res.status !== "success") {
      //   console.warn(
      //     `Unexpected status "${res.status}" for ${UnitName}, skipping update`
      //   );
      //   return; // Skip updates for unknown statuses
      // }





  useEffect(() => {
    axios
      .post("https://narvas.3dservices.co.ug/devices/configured/all", {
        data: { data_level: getCookie("_stl_ggl_lvx"), account_uid: getCookie("_stl_ggl_ctp") },
      })
      .then((res) => {
        if (res.data.status === "success") {
          setUnits(res.data.data.map((u: any) => ({
            value: u.device_imei,
            label: u.device_name,
            uuid: u.simcard_uid,
            billing_status: u.billing_status,
            subscription_status: u.subscription_status || "running",
          })));
        }
      })
      .catch(() => Swal.fire("Error", "Failed to load units", "error"));
  }, []);

  const handleUnitClick = (unit: Unit) => {
    setSelectedUnit(unit);
    setDeviceData(null);
    setPosition(null);
    setIsLoading(true);
    startStream(unit.value, unit.label);
  };

  const handleCloseSidebar = () => {
    setSelectedUnit(null);
    stopStream();
  };

  const handleLock = async (imei: string) => {
    const { value: password } = await Swal.fire({
      title: "Confirm Lock",
      input: "password",
      inputLabel: "Password",
      showCancelButton: true,
    });
    if (!password) return;

    const { value: speed } = await Swal.fire({
      title: "Max Speed (optional)",
      input: "number",
      inputValue: 0,
    });

    await axios.post("https://narvas.3dservices.co.ug/authenticate/command", {
      data: {
        command: "block",
        imei_number: imei,
        user_password: password,
        user_authenticating: getCookie("_stl_ggl_ctc"),
        moving_speed: speed || "0",
      },
    }).then(res => {
      Swal.fire("Success", res.data.message || "Locked", "success");
    }).catch(() => Swal.fire("Failed", "Wrong password or server error", "error"));
  };

  const handleRestore = async (imei: string) => {
    const { value: password } = await Swal.fire({
      title: "Confirm Restore",
      input: "password",
      inputLabel: "Password",
      showCancelButton: true,
    });
    if (!password) return;

    await axios.post("https://narvas.3dservices.co.ug/authenticate/command", {
      data: {
        command: "restore",
        imei_number: imei,
        user_password: password,
        moving_speed: "0",
        user_authenticating: getCookie("_stl_ggl_ctc"),
      },
    }).then(res => {
      Swal.fire("Restored", res.data.message || "Device restored", "success");
    }).catch(() => Swal.fire("Failed", "Wrong password", "error"));
  };

  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <Container fluid className="flex-grow-1 position-relative mt-2">
          <div className="row g-3 min-vh-100">
            <div className="col-md-4">
              <UnitList
                units={units}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedUnit={selectedUnit}
                tokenStates={tokenStates}
                onUnitClick={handleUnitClick}
                onToggleToken={(imei, state) => {
                  deviceTokenPausePlay(imei, state ? "play" : "pause");
                  setTokenStates(prev => ({ ...prev, [imei]: state }));
                }}
              />
            </div>

            <div className="col-md-8 position-relative">
              <LiveMap position={position} motionState={deviceData?.motion_state || ""} />
            </div>
          </div>
        </Container>

        <DeviceSidebar
          isOpen={!!selectedUnit}
          isLoading={isLoading}
          unitName={selectedUnit?.label || ""}
          data={deviceData}
          onClose={handleCloseSidebar}
          onLock={handleLock}
          onRestore={handleRestore}
        />

        <Footer />
      </div>
    </>
  );
}