import { useEffect, useState } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import { getSettings } from "../../services/settings.service";

function Settings() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await getSettings();
    setSettings(data);
  };

  if (!settings)
    return (
      <AdminLayout title="Settings">
        Loading...
      </AdminLayout>
    );

  return (
    <AdminLayout title="Website Settings">
      <h2>{settings.organizationName}</h2>

      <p>{settings.slogan}</p>

      <hr />

      <p>Email : {settings.email}</p>

      <p>Phone : {settings.phone}</p>

      <p>Address : {settings.address}</p>
    </AdminLayout>
  );
}

export default Settings;