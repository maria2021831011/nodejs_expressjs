
const routing = require("./routing");
const PORT = 4008;
routing.listen(PORT, () => {
  console.log(`SERVER IS RUNNING AT http://localhost:${PORT}`);
});
