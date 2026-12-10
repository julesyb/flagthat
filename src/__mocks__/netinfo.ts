// Jest stand-in for NetInfo: always connected, nothing to listen to.
const NetInfo = {
  configure: () => {},
  addEventListener: () => () => {},
  fetch: async () => ({ isConnected: true, isInternetReachable: null }),
};

export default NetInfo;
