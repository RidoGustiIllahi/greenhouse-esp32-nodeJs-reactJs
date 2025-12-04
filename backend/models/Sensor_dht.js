module.exports = ( sequelize, DataTypes ) => {

    const Sensor_dht = sequelize.define('Sensor_dht', {
        id_dht: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        temperature: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        humidity: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    });

    return Sensor_dht;
};