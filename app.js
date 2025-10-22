const express = require('express');
const cors = require('cors');
const os = require('os');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const productRoutes = require('./routes/products');
app.use('/products', productRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
});
