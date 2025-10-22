const express = require('express');
const path = require('path');

// import morgan - mục đích ghi log các request HTTP gửi đến server. 
const morgan = require('morgan');

// import method 
const methodOverride = require('method-override')
const handlebars = require('express-handlebars');

// import routes 
const route = require('./routes');
const db = require('./config/db');

// connect to DB
db.connect();

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());

app.use(methodOverride('_method'))

// http logger
// app.use(morgan('combined'))

// template engine
app.engine(
  'hbs',
  handlebars.engine({
    extname: '.hbs',
    helpers: {
      inc: (value) => parseInt(value) + 1,
      formatDate: function (date) {
        if (!date) return '';
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
      }
  }
  }),
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

//Routes init
route(app);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
