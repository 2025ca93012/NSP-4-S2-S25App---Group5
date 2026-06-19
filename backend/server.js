const app = require('./app');

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`DevOps Buddy backend running on port ${PORT}`);
});
