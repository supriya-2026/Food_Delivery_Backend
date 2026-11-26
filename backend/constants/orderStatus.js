const ORDER_STATUS = Object.freeze({
    PENDING: "Pending",
    PREPARING: "Preparing",
    OUT_FOR_DELIVERY: "Out for Delivery",
    DELIVERED: "Delivered"
});

const ORDER_STATUS_VALUES = Object.values(ORDER_STATUS);

module.exports = {
    ORDER_STATUS,
    ORDER_STATUS_VALUES
};
