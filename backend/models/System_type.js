module.exports = ( sequelize, DataTypes ) => {

    const System_type = sequelize.define('System_type', {
        id_system: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        state: {
            type: DataTypes.ENUM('auto', 'manual'),
            allowNull: false
        },
        changedBy: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    return System_type;
};