SELECT
    SUBSTR(order_purchase_timestamp, 1, 7) AS order_month,
    COUNT(*) AS total_orders
FROM orders
GROUP BY SUBSTR(order_purchase_timestamp, 1, 7)
ORDER BY order_month;

SELECT
    ROUND(AVG(order_value), 2) AS average_order_value
FROM (
    SELECT
        order_id,
        SUM(price) AS order_value
    FROM order_items
    GROUP BY order_id
) order_totals;
db.customers.aggregate([
  {
    $group: {
      _id: "$customer_city",
      total_customers: { $sum: 1 }
    }
  },
  {
    $sort: { total_customers: -1 }
  },
  {
    $limit: 10
  }
])

db.customers.find(
  {},
  {
    _id: 0,
    customer_city: 1,
    customer_state: 1
  }
).limit(10)

db.customers.countDocuments({
  customer_state: "SP"
})
