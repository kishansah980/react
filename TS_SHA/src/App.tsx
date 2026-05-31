function App() {

  // enum
  enum DeviceStatus {
    On,
    Off,
    Standby
  }
  type SmartDevice = [string, string, DeviceStatus]
  function toggleDeviceStatus(
    device: SmartDevice,
    newStatus: DeviceStatus
  ): SmartDevice {
    let currentStatus = device[2];

    if ( currentStatus === DeviceStatus.Off && newStatus === DeviceStatus.Standby) {
console.log("Cannot go directly from Off to Standby");
   return device;
 }
    device[2] = newStatus;
    return device;
  }

  let device1: SmartDevice = [
    "Living Room Light",
    "Light",
    DeviceStatus.Off
  ];

  console.log(
    toggleDeviceStatus(device1, DeviceStatus.On)
  );

  return (
    <h1>Check Console</h1>
  );
}

export default App;