import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
import pickle
import json
import requests

# Fetch the CSV data from the provided URL
url = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Copy%20of%20Sample_DATA-8o4fGbIQkq81L83IQVikTKpjCO3KT3.csv"
df = pd.read_csv(url)

print("[v0] Data loaded successfully")
print(f"[v0] Dataset shape: {df.shape}")
print(f"[v0] Columns: {df.columns.tolist()}")
print(f"[v0] Fraud distribution:\n{df['fraud'].value_counts()}")

# Data preprocessing
# Select features for the model
feature_columns = [
    'Transaction_Frequency',
    'Transaction_Amount_Deviation',
    'Days_Since_Last_Transaction',
    'amount'
]

# Encode categorical features
categorical_features = ['Transaction_Type', 'Payment_Gateway', 'Device_OS', 'Transaction_Channel']
label_encoders = {}

df_processed = df.copy()

for col in categorical_features:
    le = LabelEncoder()
    df_processed[col] = le.fit_transform(df_processed[col].astype(str))
    label_encoders[col] = le
    feature_columns.append(col)

# Handle missing values
df_processed = df_processed.fillna(0)

X = df_processed[feature_columns]
y = df_processed['fraud']

print(f"[v0] Features shape: {X.shape}")
print(f"[v0] Target distribution: {y.value_counts().to_dict()}")

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Scale the features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train the model
model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=15, min_samples_split=5)
model.fit(X_train_scaled, y_train)

# Evaluate the model
train_score = model.score(X_train_scaled, y_train)
test_score = model.score(X_test_scaled, y_test)

print(f"[v0] Training accuracy: {train_score:.4f}")
print(f"[v0] Testing accuracy: {test_score:.4f}")

# Feature importance
feature_importance = dict(zip(feature_columns, model.feature_importances_))
print(f"[v0] Top features: {sorted(feature_importance.items(), key=lambda x: x[1], reverse=True)[:5]}")

# Save the model and preprocessing objects
with open('public/model.pkl', 'wb') as f:
    pickle.dump(model, f)

with open('public/scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)

# Save label encoders
with open('public/label_encoders.pkl', 'wb') as f:
    pickle.dump(label_encoders, f)

# Save feature columns
with open('public/feature_columns.json', 'w') as f:
    json.dump(feature_columns, f)

print("[v0] Model and preprocessing objects saved successfully")
