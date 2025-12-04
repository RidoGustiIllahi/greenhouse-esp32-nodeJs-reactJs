module.exports = ( sequelize, DataTypes ) => {

    const Sensor_ldr = sequelize.define('Sensor_ldr', {
        id_ldr: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        lux: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    });

    return Sensor_ldr;
};