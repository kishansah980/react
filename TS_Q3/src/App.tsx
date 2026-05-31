function App() {

  // enum
  enum DeviceStatus {
    On,
    Off,
    Standby
  }

  // tuple
  type SmartDevice = [string, string, DeviceStatus];

  // function
  function toggleDeviceStatus(
    device: SmartDevice,
    newStatus: DeviceStatus
  ): SmartDevice {

    // current status
    let currentStatus = device[2];

    // invalid transition
    if (
      currentStatus === DeviceStatus.Off &&
      newStatus === DeviceStatus.Standby
    ) {

      console.log("Cannot go directly from Off to Standby");

      return device;
    }

    // update status
    device[2] = newStatus;

    return device;
  }

  // sample device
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