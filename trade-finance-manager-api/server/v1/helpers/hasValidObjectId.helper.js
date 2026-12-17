// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { ObjectId } = require('mongodb');

exports.hasValidObjectId = (objectId) => ObjectId.isValid(objectId);
