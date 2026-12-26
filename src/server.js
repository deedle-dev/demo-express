const app = require('./app');
const { connect } = require('./db');

connect().then(() => {
  app.listen(process.env.PORT || 3000);
});
