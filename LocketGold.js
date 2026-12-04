var obj = JSON.parse($response.body);

const locketSubscription = {
  is_sandbox: false,
  ownership_type: "PURCHASED",
  billing_issues_detected_at: null,
  period_type: "normal",
  expires_date: "2099-12-31T23:59:59Z",
  grace_period_expires_date: null,
  unsubscribe_detected_at: null,
  original_purchase_date: "2024-01-01T00:00:00Z",
  purchase_date: "2024-01-01T00:00:00Z",
  store: "app_store"
};

const locketEntitlement = {
  grace_period_expires_date: null,
  purchase_date: "2024-01-01T00:00:00Z",
  product_identifier: "com.locket.Locket.Gold",
  expires_date: "2099-12-31T23:59:59Z"
};

if (obj && obj.subscriber) {
  obj.subscriber.subscriptions["com.locket.Locket.Gold"] = locketSubscription;
  obj.subscriber.entitlements["Gold"] = locketEntitlement;
}

$done({ body: JSON.stringify(obj) });
