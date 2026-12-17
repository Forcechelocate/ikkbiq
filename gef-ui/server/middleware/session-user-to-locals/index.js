// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const sessionUserToLocals = (req, res, next) => {
  if (req.session && req.session.user) {
    res.locals.user = req.session.user;
  }

  return next();
};

module.exports = sessionUserToLocals;
