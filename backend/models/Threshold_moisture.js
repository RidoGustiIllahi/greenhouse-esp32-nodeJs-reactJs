module.exports = ( sequelize, DataTypes ) => {

    const Threshold_moisture = sequelize.define('Threshold_moisture', {
        id_moisture: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        value: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        changedBy: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    return Threshold_moisture;
};