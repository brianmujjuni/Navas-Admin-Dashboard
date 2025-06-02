import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "select2/dist/css/select2.min.css";
import Preloader from "./uis-basics/preloader";
<<<<<<< HEAD
=======
import getAllConfigured_Units from "./UnitList";
>>>>>>> repo-b/mvpGeofence

function UnitConfigurator() {
  const deviceImei = useRef<HTMLInputElement | null>(null);
  const deviceName = useRef<HTMLInputElement | null>(null);
<<<<<<< HEAD
  const deviceSimcard = useRef<HTMLInputElement | null>(null);
=======
  const deviceSimcard = useRef<HTMLSelectElement | null>(null);
>>>>>>> repo-b/mvpGeofence
  const carMake = useRef<HTMLInputElement | null>(null);
  const carModel = useRef<HTMLInputElement | null>(null);
  const vinNumber = useRef<HTMLInputElement | null>(null);
  const unitType = useRef<HTMLSelectElement | null>(null);
  const billingPlan = useRef<HTMLInputElement | null>(null);
  //let ignition_detection = useRef<HTMLSelectElement | null>(null);

  const [statusUpdate, setStatusUpdate] = useState("");
  const [statusUpdateXirgo, setStatusUpdateXirgo] = useState("");
  const [statusUpdateWetrack, setStatusUpdateWetrack] = useState("");

  const [activeTab, setActiveTab] = useState("home-b2");
  const [selectedModel, setSelectedModel] =
    useState<keyof typeof parameterConfigurations>("xirgo_global");
  const [searchQueryModel, setSearchQueryModel] = useState("");
  const [showDropdownModel, setShowDropdownModel] = useState(false);

  const [loading, setLoading] = useState(false);
  const [loadingXirgo, setLoadingXirgo] = useState(false);
  const [loadingWetrack, setLoadingWetrack] = useState(false);

  // Simcard Dropdown
  const [searchQueryType, setSearchQueryType] = useState("");
  const [showDropdownType, setShowDropdownType] = useState(false);
  const [selectedType, setSelectedType] = useState("");

  // clients Dropdown
  const [searchQueryTypeClient, setSearchQueryTypeClient] = useState("");
  const [showDropdownTypeClient, setShowDropdownTypeClient] = useState(false);
  const [selectedTypeClient, setSelectedTypeClient] = useState("");

  // billing plan Dropdown
  const [searchQueryTypeBillingPlan, setSearchQueryTypeBillingPlan] =
    useState("");
  const [showDropdownTypeBillingPlan, setShowDropdownTypeBillingPlan] =
    useState(false);
  const [selectedTypeBillingPlan, setSelectedTypeBillingPlan] = useState("");

  // References for detecting clicks outside
  const modelDropdownRef = useRef<HTMLDivElement | null>(null);
  const simcardDropdownRef = useRef<HTMLDivElement | null>(null);
  const clientListDropdownRef = useRef<HTMLDivElement | null>(null);
  const billingPlanListDropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modelDropdownRef.current &&
        !modelDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownModel(false);
      }
      if (
        simcardDropdownRef.current &&
        !simcardDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownType(false);
      }

      if (
        clientListDropdownRef.current &&
        !clientListDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownTypeClient(false);
      }

      if (
        billingPlanListDropdownRef.current &&
        !billingPlanListDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownTypeBillingPlan(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [simCards, setSimCards] = useState([{ value: "", label: "None" }]);

  function getSimcards() {
    axios
      .get("https://narvas.3dservices.co.ug/devices/simcards/all")
      .then((response) => {
        if (response.data && response.data.status === "success") {
          const simcardsData = response.data.data.map((simcard: any) => ({
            value: simcard.simcard_uid,
            label: simcard.simcard_number,
          }));
          setSimCards(simcardsData);
        }
      })
      .catch((error) => {
        console.error("Error fetching simcards:", error);
      });
  }

  const deviceModels = [
    { value: "", label: "None" },
    { value: "xirgo_global", label: "Xirgo Global" },
    { value: "teltonika", label: "Teltonika" },
    { value: "wetrack2_gto6", label: "Wetrack2 / GTo6 Protocol" },
    { value: "ruptela", label: "Ruptela" },
  ];

  const [clientList, setClientList] = useState([{ value: "", label: "None" }]);

  function getClients() {
    axios
      .get("https://narvas.3dservices.co.ug/clients/all")
      .then((response) => {
        if (response.data && response.data.status === "success") {
          const clientsData = response.data.data.map((client: any) => ({
            value: client.client_uid,
            label: client.client_name,
          }));
          setClientList(clientsData);
        }
      })
      .catch((error) => {
        console.error("Error fetching clients:", error);
      });
  }

  useEffect(() => {
    getSimcards();
    getClients();
  }, []);

  const billingPlans = [
    { value: "", label: "None" },
    { value: "1", label: "1" },
    { value: "3", label: "3" },
    { value: "6", label: "6" },
    { value: "12", label: "12" },
    { value: "36", label: "36" },
  ];

  const filteredModels = deviceModels.filter((device) =>
    device.label.toLowerCase().includes(searchQueryModel.toLowerCase())
  );

  const filteredSimcards = simCards.filter((type) =>
    type.label.toLowerCase().includes(searchQueryType.toLowerCase())
  );

  const filteredClients = clientList.filter((type) =>
    type.label.toLowerCase().includes(searchQueryTypeClient.toLowerCase())
  );

  const filteredBillingPlans = billingPlans.filter((type) =>
    type.label.toLowerCase().includes(searchQueryTypeBillingPlan.toLowerCase())
  );

  function TeltonikaConfigurations_List() {
    return (
      <>
        <option value="">Select Source</option>
        <option value="239">Ignition</option>
        <option value="240">Movement</option>
        <option value="80">Data Mode</option>
        <option value="21">GSM Signal</option>
        <option value="200">Sleep Mode</option>
        <option value="69">GNSS Status</option>
        <option value="181">GNSS PDOP</option>
        <option value="182">GNSS HDOP</option>
        <option value="66">External Voltage</option>
        <option value="24">Speed</option>
        <option value="205">GSM Cell ID</option>
        <option value="206">GSM Area Code</option>
        <option value="67">Battery Voltage</option>
        <option value="68">Battery Current</option>
        <option value="241">Active GSM Operator</option>
        <option value="199">Trip Odometer</option>
        <option value="16">Total Odometer</option>
        <option value="1">Digital Input 1</option>
        <option value="9">Analog Input 1</option>
        <option value="179">Digital Output 1</option>
        <option value="12">Fuel Used GPS</option>
        <option value="13">Fuel Rate GPS</option>
        <option value="17">Axis X</option>
        <option value="18">Axis Y</option>
        <option value="19">Axis Z</option>
        <option value="11">ICCID1</option>
        <option value="10">SD Status</option>
        <option value="2">Digital Input 2</option>
        <option value="3">Digital Input 3</option>
        <option value="6">Analog Input 2</option>
        <option value="180">Digital Output 2</option>
        <option value="72">Dallas Temperature 1</option>
        <option value="73">Dallas Temperature 2</option>
        <option value="74">Dallas Temperature 3</option>
        <option value="75">Dallas Temperature 4</option>
        <option value="76">Dallas Temperature ID 1</option>
        <option value="77">Dallas Temperature ID 2</option>
        <option value="79">Dallas Temperature ID 3</option>
        <option value="71">Dallas Temperature ID 4</option>
        <option value="78">iButton</option>
        <option value="207">RFID</option>
        <option value="201">LLS 1 Fuel Level</option>
        <option value="202">LLS 1 Temperature</option>
        <option value="203">LLS 2 Fuel Level</option>
        <option value="204">LLS 2 Temperature</option>
        <option value="210">LLS 3 Fuel Level</option>
        <option value="211">LLS 3 Temperature</option>
        <option value="212">LLS 4 Fuel Level</option>
        <option value="213">LLS 4 Temperature</option>
        <option value="214">LLS 5 Fuel Level</option>
        <option value="215">LLS 5 Temperature</option>
        <option value="15">Eco Score</option>
        <option value="113">Battery Level</option>
        <option value="238">User ID</option>
        <option value="237">Network Type</option>
        <option value="4">Pulse Counter Din1</option>
        <option value="5">Pulse Counter Din2</option>
        <option value="263">BT Status</option>
        <option value="264">Barcode ID</option>
        <option value="303">Instant Movement</option>
        <option value="327">UL202-02 Sensor Fuel level</option>
        <option value="483">UL202-02 Sensor Status</option>
        <option value="380">Digital output 3</option>
        <option value="381">Ground Sense</option>
        <option value="387">ISO6709 Coordinates</option>
        <option value="636">UMTS/LTE Cell ID</option>
        <option value="403">Driver Name</option>
        <option value="404">Driver card license type</option>
        <option value="405">Driver Gender</option>
        <option value="406">Driver Card ID</option>
        <option value="407">Driver card expiration date</option>
        <option value="408">Driver Card place of issue</option>
        <option value="409">Driver Status Event</option>
        <option value="329">AIN Speed</option>
        <option value="500">MSP500 vendor name</option>
        <option value="501">MSP500 vehicle number</option>
        <option value="502">MSP500 speed sensor</option>
        <option value="637">Wake Reason</option>
        <option value="10800">EYE Temperature 1</option>
        <option value="10801">EYE Temperature 2</option>
        <option value="10802">EYE Temperature 3</option>
        <option value="10803">EYE Temperature 4</option>
        <option value="10804">EYE Humidity 1</option>
        <option value="10805">EYE Humidity 2</option>
        <option value="10806">EYE Humidity 3</option>
        <option value="10807">EYE Humidity 4</option>
        <option value="10808">EYE Magnet 1</option>
        <option value="10809">EYE Magnet 2</option>
        <option value="10810">EYE Magnet 3</option>
        <option value="10811">EYE Magnet 4</option>
        <option value="155">Geofence zone 01</option>
        <option value="156">Geofence zone 02</option>
        <option value="157">Geofence zone 03</option>
        <option value="158">Geofence zone 04</option>
        <option value="159">Geofence zone 05</option>
        <option value="61">Geofence zone 06</option>
        <option value="62">Geofence zone 07</option>
        <option value="63">Geofence zone 08</option>
        <option value="64">Geofence zone 09</option>
        <option value="65">Geofence zone 10</option>
        <option value="70">Geofence zone 11</option>
        <option value="88">Geofence zone 12</option>
        <option value="91">Geofence zone 13</option>
        <option value="92">Geofence zone 14</option>
        <option value="93">Geofence zone 15</option>
        <option value="94">Geofence zone 16</option>
        <option value="95">Geofence zone 17</option>
        <option value="96">Geofence zone 18</option>
        <option value="97">Geofence zone 19</option>
        <option value="98">Geofence zone 20</option>
        <option value="99">Geofence zone 21</option>
        <option value="153">Geofence zone 22</option>
        <option value="154">Geofence zone 23</option>
        <option value="190">Geofence zone 24</option>
        <option value="191">Geofence zone 25</option>
        <option value="192">Geofence zone 26</option>
        <option value="193">Geofence zone 27</option>
        <option value="194">Geofence zone 28</option>
        <option value="195">Geofence zone 29</option>
        <option value="196">Geofence zone 30</option>
        <option value="197">Geofence zone 31</option>
        <option value="198">Geofence zone 32</option>
        <option value="208">Geofence zone 33</option>
        <option value="209">Geofence zone 34</option>
        <option value="216">Geofence zone 35</option>
        <option value="217">Geofence zone 36</option>
        <option value="218">Geofence zone 37</option>
        <option value="219">Geofence zone 38</option>
        <option value="220">Geofence zone 39</option>
        <option value="221">Geofence zone 40</option>
        <option value="222">Geofence zone 41</option>
        <option value="223">Geofence zone 42</option>
        <option value="224">Geofence zone 43</option>
        <option value="225">Geofence zone 44</option>
        <option value="226">Geofence zone 45</option>
        <option value="227">Geofence zone 46</option>
        <option value="228">Geofence zone 47</option>
        <option value="229">Geofence zone 48</option>
        <option value="230">Geofence zone 49</option>
        <option value="231">Geofence zone 50</option>
        <option value="175">Auto Geofence</option>
        <option value="250">Trip</option>
        <option value="255">Over Speeding</option>
        <option value="257">Crash trace data</option>
        <option value="285">Blood alcohol content</option>
        <option value="251">Idling</option>
        <option value="253">Green driving type</option>
        <option value="246">Towing</option>
        <option value="252">Unplug</option>
        <option value="247">Crash detection</option>
        <option value="248">Immobilizer</option>
        <option value="254">Green Driving Value</option>
        <option value="249">Jamming</option>
        <option value="14">ICCID2</option>
        <option value="243">Green driving event duration</option>
        <option value="236">Alarm</option>
        <option value="258">EcoMaximum</option>
        <option value="259">EcoAverage</option>
        <option value="260">EcoDuration</option>
        <option value="283">Driving State</option>
        <option value="284">Driving Records</option>
        <option value="391">Private mode</option>
        <option value="317">Crash event counter</option>
        <option value="449">Ignition On Counter</option>
        <option value="256">VIN</option>
        <option value="30">Number of DTC</option>
        <option value="31">Engine Load</option>
        <option value="32">Coolant Temperature</option>
        <option value="33">Short Fuel Trim</option>
        <option value="34">Fuel pressure</option>
        <option value="35">Intake MAP</option>
        <option value="36">Engine RPM</option>
        <option value="37">Vehicle Speed</option>
        <option value="38">Timing Advance</option>
        <option value="39">Intake Air Temperature</option>
        <option value="40">MAF</option>
        <option value="41">Throttle Position</option>
        <option value="42">Runtime since engine start</option>
        <option value="43">Distance Traveled MIL On</option>
        <option value="44">Relative Fuel Rail Pressure</option>
        <option value="45">Direct Fuel Rail Pressure</option>
        <option value="46">Commanded EGR</option>
        <option value="47">EGR Error</option>
        <option value="48">Fuel Level</option>
        <option value="49">Distance Since Codes Clear</option>
        <option value="50">Barometic Pressure</option>
        <option value="51">Control Module Voltage</option>
        <option value="52">Absolute Load Value</option>
        <option value="759">Fuel Type</option>
        <option value="53">Ambient Air Temperature</option>
        <option value="54">Time Run With MIL On</option>
        <option value="55">Time Since Codes Cleared</option>
        <option value="56">Absolute Fuel Rail Pressure</option>
        <option value="57">Hybrid battery pack life</option>
        <option value="58">Engine Oil Temperature</option>
        <option value="59">Fuel injection timing</option>
        <option value="540">Throttle position group</option>
        <option value="541">Commanded Equivalence R</option>
        <option value="542">Intake MAP 2 bytes</option>
        <option value="543">Hybrid System Voltage</option>
        <option value="544">Hybrid System Current</option>
        <option value="281">Fault Codes</option>
        <option value="60">Fuel Rate</option>
        <option value="389">OBD OEM Total Mileage</option>
        <option value="390">OBD OEM Fuel Level</option>
        <option value="402">OEM Distance Until Service</option>
        <option value="410">OEM Battery charge state</option>
        <option value="411">OEM Battery charge level</option>
        <option value="412">OEM Battery power consumption</option>
        <option value="755">OEM Remaining distance</option>
        <option value="1151">OEM Battery State Of Health</option>
        <option value="1152">OEM Battery Temperature</option>
        <option value="385">Beacon</option>
        <option value="548">Advanced BLE Beacon data</option>
        <option value="25">BLE Temperature #1</option>
        <option value="26">BLE Temperature #2</option>
        <option value="27">BLE Temperature #3</option>
        <option value="28">BLE Temperature #4</option>
        <option value="29">BLE Battery #1</option>
        <option value="20">BLE Battery #2</option>
        <option value="22">BLE Battery #3</option>
        <option value="23">BLE Battery #4</option>
        <option value="86">BLE Humidity #1</option>
        <option value="104">BLE Humidity #2</option>
        <option value="106">BLE Humidity #3</option>
        <option value="108">BLE Humidity #4</option>
        <option value="270">BLE Fuel Level #1</option>
        <option value="273">BLE Fuel Level #2</option>
        <option value="276">BLE Fuel Level #3</option>
        <option value="279">BLE Fuel Level #4</option>
        <option value="306">BLE Fuel Frequency #1</option>
        <option value="307">BLE Fuel Frequency #2</option>
        <option value="308">BLE Fuel Frequency #3</option>
        <option value="309">BLE Fuel Frequency #4</option>
        <option value="335">BLE Luminosity #1</option>
        <option value="336">BLE Luminosity #2</option>
        <option value="337">BLE Luminosity #3</option>
        <option value="338">BLE Luminosity #4</option>
        <option value="331">BLE 1 Custom #1</option>
        <option value="463">BLE 1 Custom #2</option>
        <option value="464">BLE 1 Custom #3</option>
        <option value="465">BLE 1 Custom #4</option>
        <option value="466">BLE 1 Custom #5</option>
        <option value="332">BLE 2 Custom #1</option>
        <option value="467">BLE 2 Custom #2</option>
        <option value="468">BLE 2 Custom #3</option>
        <option value="469">BLE 2 Custom #4</option>
        <option value="470">BLE 2 Custom #5</option>
        <option value="333">BLE 3 Custom #1</option>
        <option value="471">BLE 3 Custom #2</option>
        <option value="472">BLE 3 Custom #3</option>
        <option value="473">BLE 3 Custom #4</option>
        <option value="474">BLE 3 Custom #5</option>
        <option value="334">BLE 4 Custom #1</option>
        <option value="475">BLE 4 Custom #2</option>
        <option value="476">BLE 4 Custom #3</option>
        <option value="477">BLE 4 Custom #4</option>
        <option value="478">BLE 4 Custom #5</option>
        <option value="81">Vehicle Speed</option>
        <option value="82">Accelerator Pedal Position</option>
        <option value="83">Fuel Consumed</option>
        <option value="84">Fuel Level</option>
        <option value="85">Engine RPM</option>
        <option value="87">Total Mileage</option>
        <option value="89">Fuel level</option>
        <option value="90">Door Status</option>
        <option value="100">Program Number</option>
        <option value="101">Module ID 8B</option>
        <option value="388">Module ID 17B</option>
        <option value="102">Engine Worktime</option>
        <option value="103">Engine Worktime (counted)</option>
        <option value="105">Total Mileage (counted)</option>
        <option value="107">Fuel Consumed (counted)</option>
        <option value="110">Fuel Rate</option>
        <option value="111">AdBlue Level</option>
        <option value="112">AdBlue Level</option>
        <option value="114">Engine Load</option>
        <option value="115">Engine Temperature</option>
        <option value="118">Axle 1 Load</option>
        <option value="119">Axle 2 Load</option>
        <option value="120">Axle 3 Load</option>
        <option value="121">Axle 4 Load</option>
        <option value="122">Axle 5 Load</option>
        <option value="123">Control State Flags</option>
        <option value="124">Agricultural Machinery Flags</option>
        <option value="125">Harvesting Time</option>
        <option value="126">Area of Harvest</option>
        <option value="127">Mowing Efficiency</option>
        <option value="128">Grain Mown Volume</option>
        <option value="129">Grain Moisture</option>
        <option value="130">Harvesting Drum RPM</option>
        <option value="131">Gap Under Harvesting Drum</option>
        <option value="132">Security State Flags</option>
        <option value="133">Tachograph Total Vehicle Distance</option>
        <option value="134">Trip Distance</option>
        <option value="135">Tachograph Vehicle Speed</option>
        <option value="136">Tacho Driver Card Presence</option>
        <option value="137">Driver 1 States</option>
        <option value="138">Driver 2 States</option>
        <option value="139">Driver 1 Continuous Driving Time</option>
        <option value="140">Driver 2 Continuous Driving Time</option>
        <option value="141">Driver 1 Cumulative Break Time</option>
        <option value="142">Driver 2 Cumulative Break Time</option>
        <option value="143">Driver 1 Selected Activity Duration</option>
        <option value="144">Driver 2 Selected Activity Duration</option>
        <option value="145">Driver 1 Cumulative Driving Time</option>
        <option value="146">Driver 2 Cumulative Driving Time</option>
        <option value="147">Driver 1 ID High</option>
        <option value="148">Driver 1 ID Low</option>
        <option value="149">Driver 2 ID High</option>
        <option value="150">Driver 2 ID Low</option>
        <option value="151">Battery Temperature</option>
        <option value="152">HV Battery Level</option>
        <option value="160">DTC Faults</option>
        <option value="161">Slope of Arm</option>
        <option value="162">Rotation of Arm</option>
        <option value="163">Eject of Arm</option>
        <option value="164">Horizontal Distance Arm Vehicle</option>
        <option value="165">Height Arm Above Ground</option>
        <option value="166">Drill RPM</option>
        <option value="167">Amount Of Spread Salt Square Meter</option>
        <option value="168">Battery Voltage</option>
        <option value="169">Amount Of Spread Fine Grained Salt</option>
        <option value="170">Amount Of Coarse Grained Salt</option>
        <option value="171">Amount Of Spread DiMix</option>
        <option value="172">Amount Of Spread Coarse Grained Calcium</option>
        <option value="173">Amount Of Spread Calcium Chloride</option>
        <option value="174">Amount Of Spread Sodium Chloride</option>
        <option value="176">Amount Of Spread Magnesium Chloride</option>
        <option value="177">Amount Of Spread Gravel</option>
        <option value="178">Amount Of Spread Sand</option>
        <option value="183">Width Pouring Left</option>
        <option value="184">Width Pouring Right</option>
        <option value="185">Salt Spreader Working Hours</option>
        <option value="186">Distance During Salting</option>
        <option value="187">Load Weight</option>
        <option value="188">Retarder Load</option>
        <option value="189">Cruise Time</option>
        <option value="232">CNG Status</option>
        <option value="233">CNG Used</option>
        <option value="234">CNG Level</option>
        <option value="235">Oil Level</option>
        <option value="304">Vehicles Range On Battery</option>
        <option value="305">Vehicles Range On Additional Fuel</option>
        <option value="325">VIN</option>
        <option value="282">Fault Codes</option>
        <option value="517">Security State Flags P4</option>
        <option value="518">Control State Flags P4</option>
        <option value="519">Indicator State Flags P4</option>
        <option value="520">Agricultural State Flags P4</option>
        <option value="521">Utility State Flags P4</option>
        <option value="522">Cistern State Flags P4</option>
        <option value="855">LNG Used</option>
        <option value="856">LNG Used (counted)</option>
        <option value="857">LNG Level</option>
        <option value="858">LNG Level</option>
        <option value="1100">Total LPG Used</option>
        <option value="1101">Total LPG Used Counted</option>
        <option value="1102">LPG Level Proc</option>
        <option value="1103">LPG Level Liters</option>
        <option value="898">SSF Ignition</option>
        <option value="652">SSF KeyInIgnitionLock</option>
        <option value="899">SSF Webasto</option>
        <option value="900">SSF Engine Working</option>
        <option value="901">SSF Standalone Engine</option>
        <option value="902">SSF Ready To Drive</option>
        <option value="903">SSF Engine Working On CNG</option>
        <option value="904">SSF Work Mode</option>
        <option value="905">SSF Operator</option>
        <option value="906">SSF Interlock</option>
        <option value="907">SSF Engine Lock Active</option>
        <option value="908">SSF Request To Lock Engine</option>
        <option value="653">SSF Handbrake Is Active</option>
        <option value="910">SSF Footbrake Is Active</option>
        <option value="911">SSF Clutch Pushed</option>
        <option value="912">SSF Hazard Warning Lights</option>
        <option value="654">SSF Front Left Door Open</option>
        <option value="655">SSF Front Right Door Open</option>
        <option value="656">SSF Rear Left Door Open</option>
        <option value="657">SSF Rear Right Door Open</option>
        <option value="658">SSF Trunk Door Open</option>
        <option value="913">SSF Engine Cover Open</option>
        <option value="909">SSF Roof Open</option>
        <option value="914">SSF Charging Wire Plugged</option>
        <option value="915">SSF Batttery Charging</option>
        <option value="916">SSF Electric Engine State</option>
        <option value="917">SSF Car Closed Factory Remote</option>
        <option value="662">SSF Car Is Closed</option>
        <option value="918">SSF Factory Alarm Actuated</option>
        <option value="919">SSF Factory Alarm Emulated</option>
        <option value="920">SSF Signal Close Factory Remote</option>
        <option value="921">SSF Signal Open Factory Remote</option>
        <option value="922">SSF Rearming Signal</option>
        <option value="923">SSF Trunk Door Opened Factory Remote</option>
        <option value="924">SSF CAN Module In Sleep</option>
        <option value="925">SSF Factory Remote 3x</option>
        <option value="926">SSF Factory Armed</option>
        <option value="660">
          SSF Parking Gear Active (automatic gear box)
        </option>
        <option value="661">SSF Reverse Gear Active</option>
        <option value="659">
          SSF Neutral Gear Active (automatic gear box)
        </option>
        <option value="927">SSF Drive Is Active (automatic gear box)</option>
        <option value="1083">SSF Engine Working On Dual Fuel</option>
        <option value="1084">SSF Engine Working On LPG</option>
        <option value="928">CSF Parking Lights</option>
        <option value="929">CSF Dipped Head lights</option>
        <option value="930">CSF Full Beam Headlights</option>
        <option value="931">CSF Rear Fog Lights</option>
        <option value="932">CSF Front Fog Lights</option>
        <option value="933">CSF Additional Front Lights</option>
        <option value="934">CSF Additional Rear Lights</option>
        <option value="935">CSF Light Signal</option>
        <option value="936">CSF Air Conditioning</option>
        <option value="937">CSF Cruise Control</option>
        <option value="938">CSF Automatic Retarder</option>
        <option value="939">CSF Manual Retarder</option>
        <option value="940">CSF Driver's Seatbelt Fastened</option>
        <option value="941">CSF Front Driver's Seatbelt Fastened</option>
        <option value="942">CSF Left Driver's Seatbelt Fastened</option>
        <option value="943">CSF Right Driver's Seatbelt Fastened</option>
        <option value="944">CSF Centre Driver's Seatbelt Fastened</option>
        <option value="945">CSF Front Passenger Present</option>
        <option value="946">CSF PTO</option>
        <option value="947">CSF Front Differential Locked</option>
        <option value="948">CSF Rear Differential Locked</option>
        <option value="949">CSF Central Differential 4HI Locked</option>
        <option value="950">CSF Rear Differential 4LO Locked</option>
        <option value="951">CSF Trailer Axle 1 Lift Active</option>
        <option value="952">CSF Trailer Axle 2 Lift Active</option>
        <option value="1085">CSF Trailer Connected</option>
        <option value="1086">CSF Start Stop System Inactive</option>
        <option value="953">ISF Check Engine Indicator</option>
        <option value="954">ISF ABS Indicator</option>
        <option value="955">ISF ESP Indicator</option>
        <option value="956">ISF ESP Turned Off</option>
        <option value="957">ISF Stop Indicator</option>
        <option value="958">ISF Oil Level Indicator</option>
        <option value="959">ISF Coolant liquid level</option>
        <option value="960">ISF Battery Not Charging Indicator</option>
        <option value="961">ISF Handbrake System Indicator</option>
        <option value="962">ISF AIRBAG Indicator</option>
        <option value="963">ISF EPS Indicator</option>
        <option value="964">ISF Warning Indicator</option>
        <option value="965">ISF Lights Failure Indicator</option>
        <option value="966">ISF Low Tire Pressure Indicator</option>
        <option value="967">ISF Wear Of Brake Pads Indicator</option>
        <option value="968">ISF Low Fuel Level Indicator</option>
        <option value="969">ISF Maintenence required Indicator</option>
        <option value="970">ISF Glow Plug Indicator</option>
        <option value="971">ISF FAP Indicator</option>
        <option value="972">
          ISF EPC (Electronic Power Control) Indicator
        </option>
        <option value="973">ISF Clogged Engine Oil Filter Indicator</option>
        <option value="974">ISF Low Engine Oil Pressure Indicator</option>
        <option value="975">
          ISF Too High Engine Oil Temperature Indicator
        </option>
        <option value="976">ISF Low Coolant Level Indicator</option>
        <option value="977">
          ISF Clogged Hydraulic System Oil filter Indicator
        </option>
        <option value="978">ISF Hydraulic System Low Pressure Indicator</option>
        <option value="979">ISF Hydraulic Oil Low Level Indicator</option>
        <option value="980">
          ISF Hydraulic System High Temperature Indicator
        </option>
        <option value="981">
          ISF Oil Overflow In Hydraulic Chamber Indicator
        </option>
        <option value="982">ISF Clogged Air Filter Indicator</option>
        <option value="983">ISF Clogged Fuel Filter Indicator</option>
        <option value="984">ISF Water in Fuel Indicator</option>
        <option value="985">ISF Clogged Brake System Filter Indicator</option>
        <option value="986">ISF Low Washer Fluid Level Indicator</option>
        <option value="987">ISF Low AdBlue Level Indicator</option>
        <option value="988">ISF Low Trailer Tyre Pressure Indicator</option>
        <option value="989">ISF Wear Of Trailer Brake Lining Indicator</option>
        <option value="990">
          ISF High Trailer Brake Temperature Indicator
        </option>
        <option value="991">
          ISF Incorrect Trailer Pneumatic Supply Indicator
        </option>
        <option value="992">ISF Low CNG Level Indicator</option>
        <option value="993">ASF Right Joystick Moved Right Active</option>
        <option value="994">ASF Right Joystick Moved Left Active</option>
        <option value="995">ASF Right Joystick Moved Forward Active</option>
        <option value="996">ASF Right Joystick Moved Back Active</option>
        <option value="997">ASF Left Joystick Moved Right Active</option>
        <option value="998">ASF Left Joystick Moved Left Active</option>
        <option value="999">ASF Left Joystick Moved Forward Active</option>
        <option value="1000">ASF Left Joystick Moved Back Active</option>
        <option value="1001">ASF First Rear hydraulic</option>
        <option value="1002">ASF Second Rear hydraulic</option>
        <option value="1003">ASF Third Rear hydraulic</option>
        <option value="1004">ASF Fourth Rear hydraulic</option>
        <option value="1005">ASF First Front hydraulic</option>
        <option value="1006">ASF Second Front hydraulic</option>
        <option value="1007">ASF Third Front hydraulic</option>
        <option value="1008">ASF Fourth Front hydraulic</option>
        <option value="1009">ASF Front Three-point Hitch</option>
        <option value="1010">ASF Rear Three-point Hitch</option>
        <option value="1011">ASF Front Power Take-off</option>
        <option value="1012">ASF Rear Power Take-off</option>
        <option value="1013">ASF Mowing Active</option>
        <option value="1014">ASF Threshing Active</option>
        <option value="1015">ASF Grain Release From Hopper</option>
        <option value="1016">ASF Grain Tank Is 100% Full</option>
        <option value="1017">ASF Grain Tank Is 70% Full</option>
        <option value="1018">ASF Grain Tank Is Opened</option>
        <option value="1019">ASF Unloader Drive</option>
        <option value="1020">ASF Cleaning Fan Control Turned Off</option>
        <option value="1021">ASF Threshing Drum Control Turned Off</option>
        <option value="1022">ASF Straw Walker Is Clogged</option>
        <option value="1023">
          ASF Excessive Clearance Under The Threshing Drum
        </option>
        <option value="1024">
          ASF Low Temperature Of Drive System Hydraulics Less Than 5 Grades
        </option>
        <option value="1025">
          ASF High Temperature Of Drive System Hydraulics Greater Than 86 Grades
        </option>
        <option value="1026">ASF Ear Auger Speed Below The Norm</option>
        <option value="1027">ASF Grain Auger Speed Below The Norm</option>
        <option value="1028">ASF Straw Chooper Speed Below The Norm</option>
        <option value="1029">ASF Straw Shaker Speed Below The Norm</option>
        <option value="1030">ASF Feeder Speed Below The Norm</option>
        <option value="1031">ASF Straw Chopper Switched On</option>
        <option value="1032">ASF Corn Header Connected</option>
        <option value="1033">ASF Grain Header Connected</option>
        <option value="1034">ASF Feeder Reverse Switched On</option>
        <option value="1035">
          ASF The Pressure Filter Of The Hydraulic Pump Is Clogged
        </option>
        <option value="1036">USF Spreading</option>
        <option value="1037">USF Pouring Chemicals</option>
        <option value="1038">USF Conveyor Belt</option>
        <option value="1039">USF Salt Spreader's Drive Wheel</option>
        <option value="1040">USF Brushes</option>
        <option value="1041">USF Vacuum Cleaner</option>
        <option value="1042">USF Water Supply</option>
        <option value="1043">USF Spreading</option>
        <option value="1044">USF Liquid pump</option>
        <option value="1045">USF Unloading From The Hopper</option>
        <option value="1046">
          USF Low Salt (Sand) Level In Container Indicator
        </option>
        <option value="1047">USF Low Water Level in Container Indicator</option>
        <option value="1048">USF Chemicals</option>
        <option value="1049">USF Compressor</option>
        <option value="1050">USF Water Valve Is Opened</option>
        <option value="1051">USF Cabin Moved Up Status Active</option>
        <option value="1052">USF Cabin Moved Down Status Active</option>
        <option value="1099">USF Hydraulics Work Not Permitted</option>
        <option value="1053">
          CiSF Section 1 Presence Of Fluid In The Downpipe
        </option>
        <option value="1054">CiSF Section 1 Filled</option>
        <option value="1055">CiSF Section 1 Overfilled</option>
        <option value="1056">
          CiSF Section 2 Presence Of Fluid In The Downpipe
        </option>
        <option value="1057">CiSF Section 2 Filled</option>
        <option value="1058">CiSF Section 2 Overfilled</option>
        <option value="1059">
          CiSF Section 3 Presence Of Fluid In The Downpipe
        </option>
        <option value="1060">CiSF Section 3 Filled</option>
        <option value="1061">CiSF Section 3 Overfilled</option>
        <option value="1062">
          CiSF Section 4 Presence Of Fluid In The Downpipe
        </option>
        <option value="1063">CiSF Section 4 Filled</option>
        <option value="1064">CiSF Section 4 Overfilled</option>
        <option value="1065">
          CiSF Section 5 Presence Of Fluid In The Downpipe
        </option>
        <option value="1066">CiSF Section 5 Filled</option>
        <option value="1067">CiSF Section 5 Overfilled</option>
        <option value="1068">
          CiSF Section 6 Presence Of Fluid In The Downpipe
        </option>
        <option value="1069">CiSF Section 6 Filled</option>
        <option value="1070">CiSF Section 6 Overfilled</option>
        <option value="1071">
          CiSF Section 7 Presence Of Fluid In The Downpipe
        </option>
        <option value="1072">CiSF Section 7 Filled</option>
        <option value="1073">CiSF Section 7 Overfilled</option>
        <option value="1074">
          CiSF Section 8 Presence Of Fluid In The Downpipe
        </option>
        <option value="1075">CiSF Section 8 Filled</option>
        <option value="1076">CiSF Section 8 Overfilled</option>
        <option value="400">Distance to Next Service</option>
        <option value="450">CNG Level Kg</option>
        <option value="859">Distance from need of service</option>
        <option value="860">Distance from last service</option>
        <option value="861">Time to next service</option>
        <option value="862">Time from need of service</option>
        <option value="863">Time from last serivce</option>
        <option value="864">Distance to next oil service</option>
        <option value="865">Time to next oil service</option>
        <option value="866">LVCAN Vehicle Range</option>
        <option value="867">LVCAN Total CNG counted</option>
        <option value="1079">Total Bale Count</option>
        <option value="1080">Bale Count</option>
        <option value="1081">Cut Bale Count</option>
        <option value="1082">Bale Slices</option>
        <option value="1116">LVCAN MaxRoadSpeed</option>
        <option value="1117">LVCAN ExceededRoadSpeed</option>
        <option value="1205">LVCAN RSF SpeedLimitSign</option>
        <option value="1206">LVCAN RSF EndOfSpeedLimitSign</option>
        <option value="1207">LVCAN RSF SpeedExceeded</option>
        <option value="1208">LVCAN RSF TimeSpeedLimitSign</option>
        <option value="1209">LVCAN RSF WthrSpeedLimitSign</option>
      </>
    );
  }

  function XirgoParameters_List() {
    const parameters = [
      "Select Source",
      "regtime",
      "sats",
      "speed",
      "course",
      "altitude",
      "lon",
      "lat",
      "avl_driver",
      "adc2",
      "adc6",
      "adc12",
      "adc16",
      "cell_id",
      "engine_hours",
      "f0",
      "f100",
      "f102",
      "f103",
      "lls_lvl_add1",
      "lls_lvl_add2",
      "lls_lvl_add3",
      "lls_lvl_add4",
      "lls_temp_add1",
      "lls_temp_add2",
      "lls_temp_add3",
      "lls_temp_add4",
      "can_taho",
      "dallas_id_end",
      "dallas_id_end_hex",
      "dallas_id_end_hex_raw",
      "engine_temp",
      "mcc",
      "mnc",
      "odo",
      "ta",
    ];

    return (
      <>
        {parameters.map((param) => (
          <option key={param} value={param}>
            {param}
          </option>
        ))}

        {/* Dynamically generate IN-1 to IN-16 */}
        {[...Array(16)].map((_, i) => (
          <option key={`in${i + 1}`} value={`in${i + 1}`}>
            IN-{i + 1}
          </option>
        ))}
      </>
    );
  }

  const getCookie = (name: string) => {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
    return cookie ? cookie.substring(name.length + 1) : null;
  };

  function TeltonikaParameters() {
    // State to manage all select values

    const [selectValues, setSelectValues] = useState({
      ignition_detect: "",
      engine_blocking: "",
      driver_detection: "",
      din1_work_time: "",
      din2_work_time: "",
      din3_work_time: "",
      fuel_consumption: "",
      fuel_level: "",
      milage_reading: "",
      engine_rpm: "",
      state_of_change: "",
      din4_work_time: "",
      temperature_reading: "",
      weight_reading: "",
      custom_input1: "",
      custom_input2: "",
      custom_input3: "",
      custom_input4: "",
    });

    // Handle change for all select inputs
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      const { name, value } = event.target;
      setSelectValues((prev) => ({ ...prev, [name]: value }));

      // Dynamically update the variable if it exists
    };

    // Handle form submission
    const handleSubmit = async () => {
      setLoading(true);
      setStatusUpdate("");

      let UserActing = getCookie("_stl_ggl_ctc");

      // Create a payload object that includes all selectValues
      const payload = {
        data: {
          device_imei: deviceImei.current?.value,
          device_hardware: selectedModel,
          plate_number: deviceName.current?.value,
          simcard_number: selectedType,
          car_make: carMake.current?.value,
          car_model: carModel.current?.value,
          device_client: selectedTypeClient,
          vin_number: vinNumber.current?.value,
          car_type: unitType.current?.value,
          more_local_configs: ["1", "1"],
          ...selectValues, // Spread all selectValues into the payload
          custom_input1: selectValues.custom_input1 || "no-config",
          custom_input2: selectValues.custom_input2 || "no-config",
          custom_input3: selectValues.custom_input3 || "no-config",
          custom_input4: selectValues.custom_input4 || "no-config",
          ignition_detect: selectValues.ignition_detect || "no-config",
          engine_blocking: selectValues.engine_blocking || "enabled",
          driver_detection: selectValues.driver_detection || "none",
          din1_work_time: selectValues.din1_work_time || "no-config",
          din2_work_time: selectValues.din2_work_time || "no-config",
          din3_work_time: selectValues.din3_work_time || "no-config",
          din4_work_time: selectValues.din4_work_time || "no-config",
          engine_rpm: selectValues.engine_rpm || "no-config",
          fuel_consumption: selectValues.fuel_consumption || "no-config",
          fuel_level: selectValues.fuel_level || "no-config",
          milage_reading: selectValues.milage_reading || "no-config",
          state_of_change: selectValues.state_of_change || "no-config",
          temperature_reading: selectValues.temperature_reading || "no-config",
          weight_reading: selectValues.weight_reading || "no-config",
          ignition_formular: "no-config",
          din1_worktime_formular: "no-config",
          din2_worktime_formular: "no-config",
          din3_worktime_formular: "no-config",
          din4_worktime_formular: "no-config",
          fuel_consumption_formular: "no-config",
          fuel_level_formular: "no-config",
          milage_formular: "no-config",
          engine_rpm_formular: "no-config",
          state_of_change_formular: "no-config",
          temperature_formular: "no-config",
          weight_formular: "no-config",
          custom_input1_formular: "no-config",
          custom_input2_formular: "no-config",
          custom_input3_formular: "no-config",
          custom_input4_formular: "no-config",
          refuel_litres_inminute: "no-config",
          minimum_refuel_litres: "no-config",
          refuel_settling_time: "no-config",
          refueling_speed: "no-config",
          read_drains_from_can: "no-config",
          enabled_refueling_speed: "no-config",
          calculate_mileage: "disabled",
          cfg_usr: UserActing?.toString(),
          period: billingPlan.current?.value,
          milivolts: [""],
          volt_litres: [""],
        },
      };

      try {
        const response = await axios.post(
          "https://narvas.3dservices.co.ug/configurations/new",
          payload,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        let apiStatus = response.data.status;

        if (apiStatus == "success") {
<<<<<<< HEAD
          location.reload();
=======
          getAllConfigured_Units();
>>>>>>> repo-b/mvpGeofence
          setLoading(false);
          setStatusUpdate("Unit Added Successfully");
          setTimeout(function () {
            setStatusUpdate("");
          }, 3000);
        } else {
          setLoading(false);
          setStatusUpdate("UnExpected Error - Try Again");
          setTimeout(function () {
            setStatusUpdate("");
          }, 3000);
        }
      } catch (error) {
        setLoading(false);

        if (axios.isAxiosError(error) && error.response) {
          setStatusUpdate(error.response.data.message);
          setTimeout(function () {
            setStatusUpdate("");
          }, 3000);
        } else {
          setStatusUpdate("An unexpected error occurred");
          setTimeout(function () {
            setStatusUpdate("");
          }, 3000);
        }
      }
    };

    return (
      <>
        <table>
          <tbody id="main-configstbl">
            {Object.keys(selectValues).map((key) => (
              <>
                <tr key={key}>
                  <td>{key.replace(/_/g, " ")}</td>
                  <td>
                    <select
                      value={selectValues[key as keyof typeof selectValues]}
                      onChange={(event) => handleChange(event)}
                      className="form-select js-select2"
                      name={key}
                      data-search="on"
                      style={{ width: "50%" }}
                    >
                      {TeltonikaConfigurations_List()}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      name={`${key}_formular`}
                      className="form-control"
                      autoComplete="off"
                    />
                  </td>
                </tr>
                <tr style={{ height: "20px" }}></tr>
              </>
            ))}
          </tbody>
        </table>
        <br />

        {loading ? (
          <Preloader />
        ) : (
          <button
            className="btn btn-outline-primary"
            style={{ float: "right" }}
            onClick={handleSubmit}
          >
            Add Unit
          </button>
        )}
        <span style={{ margin: "left", color: "red" }}>
          <b>{statusUpdate}</b>
        </span>
      </>
    );
  }

  function XirgoParameters() {
    // State to manage all form values
    const getCookie = (name: string) => {
      const cookies = document.cookie.split("; ");
      const cookie = cookies.find((row) => row.startsWith(`${name}=`));
      return cookie ? cookie.substring(name.length + 1) : null;
    };

    const [formValues, setFormValues] = useState({
      ignition_detection: "",
      engine_blocking: "",
      driver_detection: "",
      fuel_consumption: "",
      fuel_level: "",
      milage_reading: "",
      engine_rpm: "",
      temperature_reading: "",
      weight_reading: "",
      fuel_consumption_formular: "",
      fuel_level_formular: "",
      milage_formular: "",
      engine_rpm_formular: "",
      temperature_formular: "",
      weight_formular: "",
      calculate_mileage: "enabled",
      device_hardware: "NA",
      refuel_litres_inminute: "NA",
      minimum_refuel_litres: "NA",
      refuel_settling_time: "NA",
      refueling_speed: "NA",
      read_drains_from_can: "NA",
      enabled_refueling_speed: "NA",
    });

    // Handle input changes
    const handleChange = (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      const { name, value } = event.target;
      setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = async () => {
      const UserActing = getCookie("_stl_ggl_ctc");
      setLoadingXirgo(true);
      setStatusUpdateXirgo("");

      const payload = {
        data: {
          device_imei: deviceImei.current?.value,
          device_hardware: selectedModel,
          plate_number: deviceName.current?.value,
          simcard_number: selectedType,
          car_make: carMake.current?.value,
          car_model: carModel.current?.value,
          device_client: selectedTypeClient,
          vin_number: vinNumber.current?.value,
          car_type: unitType.current?.value,
          more_local_configs: ["1", "1"],
          // Map formValues to the payload structure
          ignition_detect: formValues.ignition_detection || "no-config",
          engine_blocking: formValues.engine_blocking || "enabled",
          driver_detection: formValues.driver_detection || "none",
          fuel_consumption: formValues.fuel_consumption || "no-config",
          fuel_level: formValues.fuel_level || "no-config",
          milage_reading: formValues.milage_reading || "no-config",
          engine_rpm: formValues.engine_rpm || "no-config",
          temperature_reading: formValues.temperature_reading || "no-config",
          weight_reading: formValues.weight_reading || "no-config",
          fuel_consumption_formular:
            formValues.fuel_consumption_formular || "no-config",
          fuel_level_formular: formValues.fuel_level_formular || "no-config",
          milage_formular: formValues.milage_formular || "no-config",
          engine_rpm_formular: formValues.engine_rpm_formular || "no-config",
          temperature_formular: formValues.temperature_formular || "no-config",
          weight_formular: formValues.weight_formular || "no-config",
          calculate_mileage: formValues.calculate_mileage || "disabled",
          state_of_change: "no-config",
          //device_hardware: formValues.device_hardware || "NA",
          refuel_litres_inminute:
            formValues.refuel_litres_inminute || "no-config",
          minimum_refuel_litres:
            formValues.minimum_refuel_litres || "no-config",
          refuel_settling_time: formValues.refuel_settling_time || "no-config",
          refueling_speed: formValues.refueling_speed || "no-config",
          read_drains_from_can: formValues.read_drains_from_can || "no-config",
          enabled_refueling_speed:
            formValues.enabled_refueling_speed || "no-config",
          // Additional fields from the payload structure
          custom_input1: "no-config",
          custom_input2: "no-config",
          custom_input3: "no-config",
          custom_input4: "no-config",
          ignition_formular: "no-config",
          din1_worktime_formular: "no-config",
          din2_worktime_formular: "no-config",
          din3_worktime_formular: "no-config",
          din4_worktime_formular: "no-config",
          state_of_change_formular: "no-config",
          custom_input1_formular: "no-config",
          custom_input2_formular: "no-config",
          custom_input3_formular: "no-config",
          custom_input4_formular: "no-config",
          din1_work_time: "no-config",
          din2_work_time: "no-config",
          din3_work_time: "no-config",
          din4_work_time: "no-config",
          cfg_usr: UserActing?.toString(),
          period: billingPlan.current?.value,
          milivolts: [""],
          volt_litres: [""],
        },
      };

      try {
        const response = await axios.post(
          "https://narvas.3dservices.co.ug/configurations/new",
          payload,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        let apiStatus = response.data.status;

        if (apiStatus == "success") {
<<<<<<< HEAD
          location.reload();
=======
          getAllConfigured_Units();
>>>>>>> repo-b/mvpGeofence
          setLoadingXirgo(false);
          setStatusUpdateXirgo("Unit Added Successfully");
          setTimeout(function () {
            setStatusUpdateXirgo("");
          }, 3000);
        } else {
          setLoadingXirgo(false);
          setStatusUpdateXirgo("UnExpected Error - Try Again");
          setTimeout(function () {
            setStatusUpdateXirgo("");
          }, 3000);
        }
      } catch (error) {
        setLoadingXirgo(false);

        if (axios.isAxiosError(error) && error.response) {
          setStatusUpdateXirgo(error.response.data.message);
          setTimeout(function () {
            setStatusUpdateXirgo("");
          }, 3000);
        } else {
          setStatusUpdateXirgo("An unexpected error occurred");
          setTimeout(function () {
            setStatusUpdateXirgo("");
          }, 3000);
        }
      }
    };

    return (
      <>
        <table>
          <tbody id="main-configstbl">
            {/* Ignition Detection */}
            <tr>
              <td>Ignition Detection</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="ignition_detection"
                  value={formValues.ignition_detection}
                  onChange={(event) =>
                    handleChange(event as React.ChangeEvent<HTMLSelectElement>)
                  }
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="hidden"
                  name="ignition_formular"
                  value="no-config"
                />
                <span>Not Applicable</span>
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Engine Blocking */}
            <tr>
              <td>Engine Blocking</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="engine_blocking"
                  value={formValues.engine_blocking}
                  onChange={(event) => handleChange(event)}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <span>Not Applicable</span>
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Driver Detection */}
            <tr>
              <td>Driver Detection</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="driver_detection"
                  value={formValues.driver_detection}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <span>Not Applicable</span>
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Fuel Consumption */}
            <tr>
              <td>Fuel Consumption</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="fuel_consumption"
                  value={formValues.fuel_consumption}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  name="fuel_consumption_formular"
                  value={formValues.fuel_consumption_formular}
                  onChange={handleChange}
                  className="form-control"
                  autoComplete="off"
                />
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Fuel Level */}
            <tr>
              <td>Fuel Level</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="fuel_level"
                  value={formValues.fuel_level}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  name="fuel_level_formular"
                  value={formValues.fuel_level_formular}
                  onChange={handleChange}
                  className="form-control"
                  autoComplete="off"
                />
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Milage Reading */}
            <tr>
              <td>Milage Reading</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="milage_reading"
                  value={formValues.milage_reading}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <div className="row">
                  <div className="col-lg-6">
                    <input
                      type="text"
                      name="milage_formular"
                      value={formValues.milage_formular}
                      onChange={handleChange}
                      className="form-control"
                      autoComplete="off"
                    />
                  </div>
                  <div className="col-lg-6 content-inline">
                    <select
                      className="form-select js-select2"
                      name="calculate_mileage"
                      value={formValues.calculate_mileage}
                      onChange={handleChange}
                    >
                      <option value="enabled">Calculations Enabled</option>
                      <option value="disabled">Calculations Disabled</option>
                    </select>
                    <sup className="ff-mono">
                      <b>Calculate Values</b>
                    </sup>
                  </div>
                </div>
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Engine RPM */}
            <tr>
              <td>Engine Rotations (RPM)</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="engine_rpm"
                  value={formValues.engine_rpm}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  name="engine_rpm_formular"
                  value={formValues.engine_rpm_formular}
                  onChange={handleChange}
                  className="form-control"
                  autoComplete="off"
                />
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
            {/* Temperature */}
            <tr>
              <td>Temperature</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="temperature_reading"
                  value={formValues.temperature_reading}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  name="temperature_formular"
                  value={formValues.temperature_formular}
                  onChange={handleChange}
                  className="form-control"
                  autoComplete="off"
                />
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>

            {/* Weight */}
            <tr>
              <td>Weight</td>
              <td>
                <select
                  className="form-select js-select2"
                  name="weight_reading"
                  value={formValues.weight_reading}
                  onChange={handleChange}
                  style={{ width: "98%" }}
                >
                  {XirgoParameters_List()}
                </select>
              </td>
              <td>
                <input
                  type="text"
                  name="weight_formular"
                  value={formValues.weight_formular}
                  onChange={handleChange}
                  className="form-control"
                  autoComplete="off"
                />
              </td>
            </tr>
            <tr style={{ height: "20px" }}></tr>
          </tbody>
        </table>
        <br />

        {loadingXirgo ? (
          <Preloader />
        ) : (
          <button
            className="btn btn-outline-primary"
            style={{ float: "right" }}
            onClick={handleSubmit}
          >
            Add Unit
          </button>
        )}
        <span style={{ margin: "left", color: "red" }}>
          <b>{statusUpdateXirgo}</b>
        </span>
      </>
    );
  }

  function Others() {
    const handleSubmit = async () => {
      setLoadingWetrack(true);
      setStatusUpdateWetrack("");

      let UserActing = getCookie("_stl_ggl_ctc");

      const payload = {
        data: {
          device_imei: deviceImei.current?.value,
          device_hardware: selectedModel,
          plate_number: deviceName.current?.value,
          simcard_number: selectedType,
          car_make: carMake.current?.value,
          car_model: carModel.current?.value,
          device_client: selectedTypeClient,
          vin_number: vinNumber.current?.value,
          car_type: unitType.current?.value,
          more_local_configs: ["1", "1"],
          custom_input1: "no-config",
          custom_input2: "no-config",
          custom_input3: "no-config",
          custom_input4: "no-config",
          ignition_detect: "no-config",
          engine_blocking: "enabled",
          driver_detection: "none",
          din1_work_time: "no-config",
          din2_work_time: "no-config",
          din3_work_time: "no-config",
          din4_work_time: "no-config",
          engine_rpm: "no-config",
          fuel_consumption: "no-config",
          fuel_level: "no-config",
          milage_reading: "no-config",
          state_of_change: "no-config",
          temperature_reading: "no-config",
          weight_reading: "no-config",
          ignition_formular: "no-config",
          din1_worktime_formular: "no-config",
          din2_worktime_formular: "no-config",
          din3_worktime_formular: "no-config",
          din4_worktime_formular: "no-config",
          fuel_consumption_formular: "no-config",
          fuel_level_formular: "no-config",
          milage_formular: "no-config",
          engine_rpm_formular: "no-config",
          state_of_change_formular: "no-config",
          temperature_formular: "no-config",
          weight_formular: "no-config",
          custom_input1_formular: "no-config",
          custom_input2_formular: "no-config",
          custom_input3_formular: "no-config",
          custom_input4_formular: "no-config",
          refuel_litres_inminute: "no-config",
          minimum_refuel_litres: "no-config",
          refuel_settling_time: "no-config",
          refueling_speed: "no-config",
          read_drains_from_can: "no-config",
          enabled_refueling_speed: "no-config",
          calculate_mileage: "disabled",
          cfg_usr: UserActing?.toString(),
          period: billingPlan.current?.value,
          milivolts: [""],
          volt_litres: [""],
        },
      };

      try {
        const response = await axios.post(
          "https://narvas.3dservices.co.ug/configurations/new",
          payload,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        let apiStatus = response.data.status;

        if (apiStatus == "success") {
<<<<<<< HEAD
          location.reload();
=======
          getAllConfigured_Units();
>>>>>>> repo-b/mvpGeofence
          setLoadingWetrack(false);
          setStatusUpdateWetrack("Unit Added Successfully");
          setTimeout(function () {
            setStatusUpdateWetrack("");
          }, 3000);
        } else {
          setLoadingWetrack(false);
          setStatusUpdateWetrack("UnExpected Error - Try Again");
          setTimeout(function () {
            setStatusUpdateWetrack("");
          }, 3000);
        }
      } catch (error) {
        setLoadingWetrack(false);

        if (axios.isAxiosError(error) && error.response) {
          setStatusUpdateWetrack(error.response.data.message);
          setTimeout(function () {
            setStatusUpdateWetrack("");
          }, 3000);
        } else {
          setStatusUpdateWetrack("An unexpected error occurred");
          setTimeout(function () {
            setStatusUpdateWetrack("");
          }, 3000);
        }
      }
    };

    return (
      <div>
        <h5>Device Model Configurations Locked-Out[_Not-Used_]</h5>
        <br></br>
        {loadingWetrack ? (
          <Preloader />
        ) : (
          <button
            className="btn btn-outline-primary"
            style={{ float: "right" }}
            onClick={handleSubmit}
          >
            Add Unit
          </button>
        )}
        <span style={{ margin: "left", color: "red" }}>
          <b>{statusUpdateWetrack}</b>
        </span>
      </div>
    );
  }

  const parameterConfigurations = {
    xirgo_global: XirgoParameters(),
    teltonika: TeltonikaParameters(),
    wetrack2_gto6: Others(),
    ruptela: Others(),
  };

  return (
    <div className="col-xl-12">
      <div className="card-header border-bottom border-dashed d-flex align-items-center">
        <h4 className="header-title">Unit Configuration ToolKit</h4>
      </div>

      {/* Device Model Dropdown */}
      <div
        ref={modelDropdownRef}
        style={{ float: "right", position: "relative", width: "250px" }}
      >
        <input
          type="text"
          className="form-control"
          placeholder="Choose Device Model"
          value={selectedModel || searchQueryModel}
          onChange={(e) => setSearchQueryModel(e.target.value)}
          onFocus={() => setShowDropdownModel(true)}
        />
        {showDropdownModel && (
          <ul
            className="list-group position-absolute w-100 mt-1"
            style={{ zIndex: 1000 }}
          >
            {filteredModels.length > 0 ? (
              filteredModels.map((device) => (
                <li
                  key={device.value}
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    setSelectedModel(
                      device.value as keyof typeof parameterConfigurations
                    );
                    setSearchQueryModel("");
                    setShowDropdownModel(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {device.label}
                </li>
              ))
            ) : (
              <li className="list-group-item text-muted">No results found</li>
            )}
          </ul>
        )}
      </div>

      {/* Tabs Navigation */}
      <ul className="nav nav-tabs nav-justified nav-bordered nav-bordered-danger mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "home-b2" ? "active" : ""}`}
            onClick={() => setActiveTab("home-b2")}
          >
            Device Properties
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "profile-b2" ? "active" : ""}`}
            onClick={() => setActiveTab("profile-b2")}
          >
            Parameter Configuration
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      <div className="tab-content">
        <div
          className={`tab-pane ${activeTab === "home-b2" ? "show active" : ""}`}
          id="home-b2"
        >
          <div className="row">
            <div className="col-md-4">
              <input
                ref={deviceImei}
                type="text"
                name="imei"
                className="form-control"
                placeholder="IMEI Number..."
              />
            </div>
            <div className="col-md-4">
              <input
                ref={deviceName}
                type="text"
                name="deviceName"
                className="form-control"
                placeholder="Device Name"
              />
            </div>
            <div
              className="col-md-4 position-relative"
              ref={simcardDropdownRef}
            >
              {/* Simcard Dropdown */}

<<<<<<< HEAD
              {/* <select
=======
              <select
>>>>>>> repo-b/mvpGeofence
                ref={deviceSimcard}
                id="simcard"
                className="form-control"
                onChange={(e) => {
                  const selectedOption = simCards.find(
                    (sim) => sim.value === e.target.value
                  );
                  if (selectedOption) {
<<<<<<< HEAD
                    setSelectedType(`${selectedOption.value}`);
=======
                    setSelectedType(
                      `${selectedOption.value} (${selectedOption.label})`
                    );
>>>>>>> repo-b/mvpGeofence
                  }
                  setSearchQueryType("");
                  setShowDropdownType(false);
                }}
                style={{ cursor: "pointer" }}
              >
                {simCards.map((sim) => (
                  <option key={sim.value} value={sim.value}>
                    {sim.label}
                  </option>
                ))}
<<<<<<< HEAD
              </select> */}

              <input
=======
              </select>

              {/* <input
>>>>>>> repo-b/mvpGeofence
                type="text"
                ref={deviceSimcard}
                className="form-control"
                placeholder="Select Simcard"
                value={selectedType || searchQueryType}
                onChange={(e) => setSearchQueryType(e.target.value)}
                onFocus={() => setShowDropdownType(true)}
              />
              {showDropdownType && (
                <ul
                  className="list-group position-absolute w-100 mt-1"
<<<<<<< HEAD
                  style={{
                    zIndex: 1000,
                    maxHeight: "200px", // Limit the height of the list
                    overflowY: "auto", // Enable scrolling if content exceeds height
                  }}
=======
                  style={{ zIndex: 1000 }}
>>>>>>> repo-b/mvpGeofence
                >
                  {filteredSimcards.length > 0 ? (
                    filteredSimcards.map((type) => (
                      <li
                        key={type.value}
                        className="list-group-item list-group-item-action"
                        onClick={() => {
<<<<<<< HEAD
                          setSelectedType(`${type.value}`);
=======
                          setSelectedType(`${type.value} (${type.label})`);
>>>>>>> repo-b/mvpGeofence
                          setSearchQueryType("");
                          setShowDropdownType(false);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {type.label}
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item text-muted">
                      No results found
                    </li>
                  )}
                </ul>
<<<<<<< HEAD
              )}
=======
              )} */}
>>>>>>> repo-b/mvpGeofence
            </div>
          </div>
          <br></br>
          <div className="row">
            <div className="col-md-4">
              <input
                ref={carMake}
                type="text"
                name="imei"
                className="form-control"
                placeholder="Car Make"
              />
            </div>
            <div className="col-sm-4">
              <input
                ref={carModel}
                type="text"
                name="imei"
                className="form-control"
                placeholder="Car Model"
              />
            </div>
            <div className="col-md-4">
              {/* <select
                className="form-control"
                data-choices
                name="choices-single-default"
                id="choices-single-default"
                value={selectedTypeClient || ""} // Ensure default empty value
                onChange={(e) => {
                  setSelectedTypeClient(e.target.value);
                  setSearchQueryTypeClient(""); // Optional: Clear search input if needed
                }}
              >
                <option value="">This is a placeholder</option>

                {(filteredClients || []).length > 0 ? (
                  filteredClients.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>
                    No results found
                  </option>
                )}
              </select> */}

              <div ref={clientListDropdownRef} style={{ position: "relative" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Client"
                  value={selectedTypeClient || searchQueryTypeClient}
                  onChange={(e) => setSearchQueryTypeClient(e.target.value)}
                  onFocus={() => setShowDropdownTypeClient(true)}
                />
                {showDropdownTypeClient && (
                  <ul
                    className="list-group position-absolute w-100 mt-1"
                    style={{
                      zIndex: 1000,
                      maxHeight: "200px",
                      overflowY: "auto",
                    }}
                  >
                    {filteredClients.length > 0 ? (
                      filteredClients.map((type) => (
                        <li
                          key={type.value}
                          className="list-group-item list-group-item-action"
                          onClick={() => {
                            setSelectedTypeClient(type.value);
                            setSearchQueryTypeClient("");
                            setShowDropdownTypeClient(false);
                          }}
                          style={{ cursor: "pointer" }}
                        >
                          {type.label}
                        </li>
                      ))
                    ) : (
                      <li className="list-group-item text-muted">
                        No results found
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <br></br>
          <div className="row">
            <div className="col-md-4">
              <input
                ref={vinNumber}
                type="text"
                name="imei"
                className="form-control"
                placeholder="Vin Number"
              />
            </div>
            <div className="col-sm-4">
              <select className="form-select" ref={unitType}>
                <option value="">Unit Type</option>
                <option value="Car">Car</option>
                <option value="Truck">Truck</option>
                <option value="Person">Person</option>
                <option value="Motorcycle">Motorcycle</option>
                <option value="CyberTruck">CyberTruck</option>
                <option value="Animal">Animal</option>
                <option value="Gas_Station_Dispensor">
                  Gas Station Dispensor
                </option>
              </select>
            </div>
            <div className="col-md-4" ref={billingPlanListDropdownRef}>
              <input
                ref={billingPlan}
                type="text"
                className="form-control"
                placeholder="Select Billing Plan"
                value={selectedTypeBillingPlan || searchQueryTypeBillingPlan}
                onChange={(e) => setSearchQueryTypeBillingPlan(e.target.value)}
                onFocus={() => setShowDropdownTypeBillingPlan(true)}
              />
              {showDropdownTypeBillingPlan && (
                <ul
                  className="list-group position-absolute w-100 mt-1"
                  style={{ zIndex: 1000 }}
                >
                  {filteredBillingPlans.length > 0 ? (
                    filteredBillingPlans.map((type) => (
                      <li
                        key={type.value}
                        className="list-group-item list-group-item-action"
                        onClick={() => {
                          setSelectedTypeBillingPlan(type.value);
                          setSearchQueryTypeBillingPlan("");
                          setShowDropdownTypeBillingPlan(false);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {type.label}
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item text-muted">
                      No results found
                    </li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
        <div
          className={`tab-pane ${
            activeTab === "profile-b2" ? "show active" : ""
          }`}
          id="profile-b2"
        >
          <p>{parameterConfigurations[selectedModel]}</p>
        </div>
      </div>
    </div>
  );
}

export default UnitConfigurator;
