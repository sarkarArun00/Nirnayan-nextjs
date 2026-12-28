"use client";

import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
  useEffect,
} from "react";
import { useRouter } from "next/navigation";
import styles from "./PatientSelectionModal.module.css";
import { getAllPatients, PatientItem } from "@/services/patient.service";
import { getLoggedInUser } from "@/actions/session.actions";

import { saveToCart } from "@/services/cart.service";
import {
  createPatient,
  editPatient,
  type CreatePatientPayload,
  type EditPatientPayload,
} from "@/services/patient.service";
import { useAlert } from "../Alert/AlertProvider";

export type CartProduct = {
  id: number;
  name: string;
  productType: "test" | "package";
  price?: string;
};

type TempPatient = {
  id: number | string;
  name: string;
  gender: string;
  age?: number;
  dob?: string;
  bloodGroup?: string;
  isNew: boolean;
};



type TempCartItem = {
  id: number;
  productType: "test" | "package";
};

type TempCartGroup = {
  patientId: number | string;
  items: TempCartItem[];
};


const TEMP_CART_KEY = "nirnayan_temp_cart";

type PatientMode = "choose" | "new" | "existing";

type PatientSelectionContextType = {
  openPatientModal: (product: CartProduct) => void;
  openAddPatientModal: () => void;
  openEditPatientModal: (patient: PatientItem) => void;
  closePatientModal: () => void;
};

const PatientSelectionContext = createContext<
  PatientSelectionContextType | undefined
>(undefined);

type Props = {
  children: ReactNode;
};

export function PatientSelectionProvider({ children }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const [mode, setMode] = useState<PatientMode>("choose");
const [isPatientOnlyMode, setIsPatientOnlyMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CartProduct | null>(
    null,
  );



  const router = useRouter();

  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(
    null,
  );

  const [patients, setPatients] = useState<PatientItem[]>([]);

  const [patientLoading, setPatientLoading] = useState(false);

  const [newPatient, setNewPatient] = useState({
    title: "",
    patientName: "",
    dob: "",
    bloodGroup: "",
    gender: "Male",
    phoneNumber: "",
    email: "",
  });

  const [editingPatient, setEditingPatient] = useState<PatientItem | null>(
    null,
  );
  const [patientFormError, setPatientFormError] = useState("");

  const [loggedInUserId, setLoggedInUserId] = useState<number | null>(null);

  const [makeDefaultPatient, setMakeDefaultPatient] = useState(false);

  const [patientLoadError, setPatientLoadError] = useState("");

  const STATIC_SCHEMA_NAME = "nir1691144565";
  const STATIC_CENTRE_ID = 13;

    const { showAlert } = useAlert();

  const [cartToast, setCartToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!cartToast) return;

    const timer = window.setTimeout(() => setCartToast(null), 2500);
    return () => window.clearTimeout(timer);
  }, [cartToast]);

  const loadPatients = async () => {
    setPatientLoading(true);
    setPatientLoadError("");
    setSelectedPatientId(null);

    try {
      const user = await getLoggedInUser();
      const userId = Number(user?.id);

      if (!Number.isSafeInteger(userId) || userId <= 0) {
        setLoggedInUserId(null);
        setPatients([]);
        setPatientLoadError("Please sign in to select a saved patient.");
        return;
      }

      setLoggedInUserId(userId);

      const response = await getAllPatients({ user_id: userId });
      setPatients(Array.isArray(response?.data) ? response.data : []);
    } catch (error) {
      setPatients([]);
      setPatientLoadError(
        error instanceof Error
          ? error.message
          : "Unable to load saved patients. Please try again.",
      );
    } finally {
      setPatientLoading(false);
    }
  };

  const savePatientCart = async (
    patient: TempPatient,
    product?: CartProduct,
  ) => {
    const cartProduct = product || selectedProduct;

    if (!cartProduct) {
      console.warn("No product selected");

      return;
    }

    try {
      const response = await saveToCart({
        patientId: Number(patient.id),

        items: [
          {
            investigationId: cartProduct.id,

            productType: cartProduct.productType,
          },
        ],
      });

      console.log("Save Cart Response:", response);

      window.dispatchEvent(new Event("cartUpdated"));

      closePatientModal();

    setCartToast({ message: "Added to cart" });
    } catch (error) {
      console.error("Save To Cart Error:", error);
    }
  };

  const [creatingPatient, setCreatingPatient] = useState(false);

  const openPatientModal = async (product: CartProduct) => {
    setEditingPatient(null);
    setPatientFormError("");
    setIsPatientOnlyMode(false);
    

    try {
      const user = await getLoggedInUser();

      if (!user?.id) {
        showAlert({
          type: "warning",
          title: "Login Required",
          message: "Please log in to add tests or packages to your cart.",
          buttonText: "OK",
        });

        return;
      }

      const defaultPatientKey = `nirnayan_default_patient_${user.id}`;
      const savedDefaultPatient = localStorage.getItem(defaultPatientKey);

      if (savedDefaultPatient) {
        const defaultPatient = JSON.parse(savedDefaultPatient) as TempPatient;

        await savePatientCart(defaultPatient, product);
        return;
      }
    } catch {
      showAlert({
        type: "error",
        title: "Unable to Continue",
        message: "Unable to process your request. Please try again.",
        buttonText: "OK",
      });

      return;
    }

    // Logged in, but no default patient: open patient selection.
    setSelectedProduct(product);
    setMode("choose");
    setSelectedPatientId(null);
    setMakeDefaultPatient(false);

    setNewPatient({
      title: "",
      patientName: "",
      dob: "",
      bloodGroup: "",
      gender: "Male",
      phoneNumber: "",
      email: "",
    });

    setIsOpen(true);
  };

  const openEditPatientModal = (patient: PatientItem) => {
    setEditingPatient(patient);
    setPatientFormError("");
    setIsPatientOnlyMode(true);
    setSelectedProduct(null);
    setSelectedPatientId(null);
    setMakeDefaultPatient(false);

    setNewPatient({
      title: patient.title ?? "",
      patientName: patient.patient_name,
      dob: patient.dob?.slice(0, 10) ?? "",
      bloodGroup: patient.blood_group ?? "",
      gender:
        patient.gender === 1
          ? "Male"
          : patient.gender === 2
            ? "Female"
            : "Other",
      phoneNumber: patient.phoneNumber ?? "",
      email: patient.patientEmail ?? "",
    });

    setMode("new");
    setIsOpen(true);
  };

  const getGenderName = (gender: number) => {
    if (gender === 1) {
      return "Male";
    }

    if (gender === 2) {
      return "Female";
    }

    return "Other";
  };

  const openAddPatientModal = () => {
  setEditingPatient(null);
  setPatientFormError("");
  setIsPatientOnlyMode(true);
  setSelectedProduct(null);
  setSelectedPatientId(null);
  setMakeDefaultPatient(false);

  setNewPatient({
    title: "",
    patientName: "",
    dob: "",
    bloodGroup: "",
    gender: "Male",
    phoneNumber: "",
    email: "",
  });

  setMode("new");
  setIsOpen(true);
};

  const getPatientImageUrl = (path: string) => {
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }

    const baseUrl = process.env.NEXT_PUBLIC_LIMS_API_BASE_URL || "";

    const cleanBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    const cleanPath = path.startsWith("/") ? path : `/${path}`;

    return `${cleanBase}${cleanPath}`;
  };

  const closePatientModal = () => {
    setIsOpen(false);
    setMode("choose");
  };

  const calculateAge = (dob: string) => {
    if (!dob) {
      return 0;
    }

    const birthDate = new Date(dob);

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const handleCreatePatient = async () => {
    if (!newPatient.title) {
      return;
    }

    if (!newPatient.patientName.trim()) {
      return;
    }

    if (!newPatient.dob) {
      return;
    }

    if (!newPatient.bloodGroup) {
      return;
    }

    if (newPatient.phoneNumber.length !== 10) {
      return;
    }

    try {
      setCreatingPatient(true);
      setPatientFormError("");

      if (editingPatient) {
        const payload: EditPatientPayload = {
          patient_id: editingPatient.id,
          centre_id: STATIC_CENTRE_ID,
          patientName: newPatient.patientName.trim(),
          gender:
            newPatient.gender === "Male"
              ? 1
              : newPatient.gender === "Female"
                ? 2
                : 3,
          blood_group: newPatient.bloodGroup,
          dob: newPatient.dob,

          // Preserve fields that this form does not edit.
          height: editingPatient.height,
          weight: editingPatient.weight,
          altPhoneNumber: editingPatient.altPhoneNumber ?? "",
          patientAddress: editingPatient.patientAddress ?? "",

          title: newPatient.title,
          phoneNumber: newPatient.phoneNumber,
          patientEmail: newPatient.email.trim(),
        };

        await editPatient(payload);

        // Keep the locally saved default patient's details current.
        try {
          if (loggedInUserId) {
            const key = `nirnayan_default_patient_${loggedInUserId}`;
            const stored = localStorage.getItem(key);
            const saved: unknown = stored ? JSON.parse(stored) : null;

            if (
              typeof saved === "object" &&
              saved !== null &&
              "id" in saved &&
              String(saved.id) === String(editingPatient.id)
            ) {
              const updatedDefault: TempPatient = {
                id: editingPatient.id,
                name: payload.patientName,
                gender: newPatient.gender,
                age: calculateAge(payload.dob),
                dob: payload.dob,
                bloodGroup: payload.blood_group,
                isNew: false,
              };

              localStorage.setItem(key, JSON.stringify(updatedDefault));
              window.dispatchEvent(new Event("defaultPatientUpdated"));
            }
          }
        } catch (error) {
          console.error("Default patient synchronization error:", error);
        }

        window.dispatchEvent(new Event("patientsUpdated"));
        closePatientModal();
        return;
      }

      const payload: CreatePatientPayload = {
        schemaName: STATIC_SCHEMA_NAME,
        centre_id: STATIC_CENTRE_ID,

        patientName: newPatient.patientName.trim(),

        age: calculateAge(newPatient.dob),

        blood_group: newPatient.bloodGroup,

        gender:
          newPatient.gender === "Male"
            ? 1
            : newPatient.gender === "Female"
              ? 2
              : 3,

        dob: newPatient.dob,

        height: 0,
        weight: 0,

        title: newPatient.title,

        phoneNumber: newPatient.phoneNumber,

        altPhoneNumber: "",

        patientAddress: "",

        patientEmail: newPatient.email.trim(),
      };

      console.log('resssss patient payload: ', payload)
      // return
      const response = await createPatient(payload);

      if (response?.status !== 1 || !response?.success || !response?.data?.id) {
        throw new Error(response?.message || "Unable to create patient.");
      }

      const createdPatient: TempPatient = {
        id: response.data.id,

        name: response.data.patient_name,

        dob: newPatient.dob,

        bloodGroup: String(response.data.blood_group ?? ""),

        gender:
          response.data.gender === 1
            ? "Male"
            : response.data.gender === 2
              ? "Female"
              : "Other",

        age: calculateAge(newPatient.dob),

        isNew: true,
      };

    if (makeDefaultPatient) {
      saveDefaultPatient(createdPatient);
    }
      
      if (isPatientOnlyMode) {
        window.dispatchEvent(new Event("patientsUpdated"));
        closePatientModal();
        return;
      }

    await savePatientCart(createdPatient);
    } catch (error) {
  console.error("Save Patient Error:", error);

  setPatientFormError(
    error instanceof Error
      ? error.message
      : "Unable to save patient."
  );
} finally {
  setCreatingPatient(false);
}
  };

  const saveDefaultPatient = (patient: TempPatient) => {
    if (!loggedInUserId) {
      console.warn("Cannot save default patient: user id missing");

      return;
    }

    const key = `nirnayan_default_patient_${loggedInUserId}`;

    localStorage.setItem(key, JSON.stringify(patient));

    console.log("Default Patient Saved:", patient);
  };

  useEffect(() => {
    const loadLoggedInUser = async () => {
      try {
        const user = await getLoggedInUser();

        if (user?.id) {
          setLoggedInUserId(user.id);

          // console.log("Patient Modal User ID:", user.id);
        }
      } catch (error) {
        console.error("Unable to get logged-in user:", error);
      }
    };

    void loadLoggedInUser();
  }, []);

  return (
    <PatientSelectionContext.Provider
      value={{
        openPatientModal,
        openAddPatientModal,
        openEditPatientModal,
        closePatientModal,
      }}
    >
      {children}

      {cartToast && (
        <div
          key={cartToast.message}
          className={styles.cartToast}
          role="status"
          aria-live="polite"
          style={{
            top: "auto",
            bottom: 24,
            right: 24,
            left: "auto",
            transform: "none",
            width: "max-content",
          }}
        >
          <span className={styles.cartToastCheck} aria-hidden="true">
            ✓
          </span>
          {cartToast.message}
        </div>
      )}

      {isOpen && (
        <div
          className={`cmn-backdrop ${isOpen ? "active" : ""}`}
          onClick={closePatientModal}
        >
          <div className="inn" onClick={(e) => e.stopPropagation()}>
            {/* Close */}
            <button
              type="button"
              className="closeBtn"
              onClick={closePatientModal}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            {/* Header */}
            <div className="header">
              <h4>{editingPatient ? "Edit Patient" : "Add Patient"}</h4>

              <p>
                {editingPatient
                  ? "Update the patient details."
                  : isPatientOnlyMode
                    ? "Enter the patient details to register a new patient."
                    : "Add a new patient or select an existing patient to continue."}
              </p>
            </div>
            <div className="content-area">
              {/* Selection Cards */}
              {!isPatientOnlyMode && (
                <div className={styles.typeGrid}>
                  {/* New Patient */}
                  <button
                    type="button"
                    className={`${styles.typeCard} ${
                      mode === "new" ? styles.active : ""
                    }`}
                    onClick={() => setMode("new")}
                  >
                    <img src="/assets/images/pt-icon2.svg" alt="" />
                    <h6>Add New Patient</h6>
                    <p>Register a new patient with their details</p>
                  </button>

                  {/* Existing Patient */}
                  <button
                    type="button"
                    className={`${styles.typeCard} ${
                      mode === "existing" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setMode("existing");
                      setSelectedPatientId(null);

                      void loadPatients();
                    }}
                  >
                    <img src="/assets/images/pt-icon1.svg" alt="" />
                    <h6>Select Existing Patient</h6>
                    <p>Find and select a patient already registered.</p>
                  </button>
                </div>
              )}
              {/* ======================
                    ADD NEW PATIENT
                ====================== */}

              {mode === "new" && (
                <div className={styles.patientSection}>
                  <h4>{editingPatient ? "Edit Patient" : "Add New Patient"}</h4>

                  {patientFormError && (
                    <p className="text-danger" role="alert">
                      {patientFormError}
                    </p>
                  )}
                  <div className="row">
                    <div className="col-lg-6 col-md-12 col-sm-12">
                      <div className={styles.formGroup}>
                        <label>
                          Title
                          <span>*</span>
                        </label>

                        <select
                          className="form-control form-select"
                          value={newPatient.title}
                          onChange={(e) =>
                            setNewPatient({
                              ...newPatient,
                              title: e.target.value,
                            })
                          }
                        >
                          <option value="" disabled>
                            Select Title
                          </option>

                          <option value="Mr.">Mr.</option>

                          <option value="Mrs.">Mrs.</option>

                          <option value="Ms.">Ms.</option>

                          {/* <option value="Master">Master</option>
                        <option value="Baby">Baby</option> */}
                        </select>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      {/* First Name */}
                      <div className={styles.formGroup}>
                        <label>
                          First Name
                          <span>*</span>
                        </label>

                        <input
                          className="form-control"
                          type="text"
                          placeholder="Your Name"
                          value={newPatient.patientName}
                          onChange={(e) =>
                            setNewPatient({
                              ...newPatient,
                              patientName: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      {/* DOB */}
                      <div className={styles.formGroup}>
                        <label>
                          DOB
                          <span>*</span>
                        </label>

                        <input
                          className="form-control"
                          type="date"
                          value={newPatient.dob}
                          onChange={(e) =>
                            setNewPatient({
                              ...newPatient,
                              dob: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      {/* Blood Group */}
                      <div className={styles.formGroup}>
                        <label>Blood Group</label>

                        <select
                          className="form-control form-select"
                          value={newPatient.bloodGroup}
                          onChange={(e) =>
                            setNewPatient({
                              ...newPatient,
                              bloodGroup: e.target.value,
                            })
                          }
                        >
                          <option value="">Blood Group</option>

                          <option value="A+">A+</option>

                          <option value="A-">A-</option>

                          <option value="B+">B+</option>

                          <option value="B-">B-</option>

                          <option value="AB+">AB+</option>

                          <option value="AB-">AB-</option>

                          <option value="O+">O+</option>

                          <option value="O-">O-</option>
                        </select>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      <div className={styles.formGroup}>
                        <label>
                          Mobile Number
                          <span>*</span>
                        </label>

                        <input
                          className="form-control"
                          type="tel"
                          placeholder="Enter mobile number"
                          maxLength={10}
                          value={newPatient.phoneNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");

                            setNewPatient({
                              ...newPatient,
                              phoneNumber: value,
                            });
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      <div className={styles.formGroup}>
                        <label>Email</label>

                        <input
                          className="form-control"
                          type="email"
                          placeholder="Enter email address"
                          value={newPatient.email}
                          onChange={(e) =>
                            setNewPatient({
                              ...newPatient,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      {/* Gender */}
                      <div className={styles.formGroup}>
                        <label>
                          Gender
                          <span>*</span>
                        </label>

                        <div className={styles.genderRow}>
                          <button
                            type="button"
                            className={
                              newPatient.gender === "Male"
                                ? styles.genderActive
                                : ""
                            }
                            onClick={() =>
                              setNewPatient({
                                ...newPatient,
                                gender: "Male",
                              })
                            }
                          >
                            <i className="fa-solid fa-mars"></i> Male
                          </button>

                          <button
                            type="button"
                            className={
                              newPatient.gender === "Female"
                                ? styles.genderActive
                                : ""
                            }
                            onClick={() =>
                              setNewPatient({
                                ...newPatient,
                                gender: "Female",
                              })
                            }
                          >
                            <i className="fa-solid fa-venus"></i> Female
                          </button>

                          <button
                            type="button"
                            className={
                              newPatient.gender === "Other"
                                ? styles.genderActive
                                : ""
                            }
                            onClick={() =>
                              setNewPatient({
                                ...newPatient,
                                gender: "Other",
                              })
                            }
                          >
                            <i className="fa-solid fa-transgender"></i> Other
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <div className={styles.defaultPatient}>
                        <label>
                          <input
                            type="checkbox"
                            checked={makeDefaultPatient}
                            onChange={(e) =>
                              setMakeDefaultPatient(e.target.checked)
                            }
                          />

                          <span>Make this my default patient</span>
                        </label>

                        <small>
                          Future tests and packages will be added directly for
                          this patient.
                        </small>
                      </div>
                    </div>
                    <div className="col-lg-12 col-md-12 col-sm-12">
                      {/* Add Patient */}
                      <button
                        type="button"
                        className="cmn_btn w-100"
                        onClick={handleCreatePatient}
                        disabled={creatingPatient}
                      >
                        {creatingPatient
                          ? editingPatient
                            ? "Updating Patient..."
                            : "Adding Patient..."
                          : editingPatient
                            ? "Update Patient"
                            : "Add Patient"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================
          EXISTING PATIENT
      ====================== */}

              {mode === "existing" && (
                <div className={styles.patientSection}>
                  <h4>Select Patient</h4>

                  <div className={styles.patientList}>
                    {patientLoading ? (
                      <div className={styles.patientLoading}>
                        Loading patients...
                      </div>
                    ) : patients.length > 0 ? (
                      patients.map((patient) => (
                        <button
                          type="button"
                          key={patient.id}
                          className={`${styles.patientCard} ${
                            selectedPatientId === patient.id
                              ? styles.selectedPatient
                              : ""
                          }`}
                          onClick={() => setSelectedPatientId(patient.id)}
                        >
                          <div className={styles.patientLeft}>
                            <div className={styles.avatar}>
                              {patient.patient_profile ? (
                                <img
                                  src={getPatientImageUrl(
                                    patient.patient_profile,
                                  )}
                                  alt={patient.patient_name}
                                />
                              ) : (
                                <span>
                                  {patient.patient_name
                                    ?.charAt(0)
                                    .toUpperCase()}
                                </span>
                              )}
                            </div>

                            <div className={styles.patientInfo}>
                              <h6>{patient.patient_name}</h6>

                              <span>
                                {getGenderName(patient.gender)}

                                {patient.dob &&
                                  ` · ${calculateAge(patient.dob)} Y`}
                              </span>

                              {patient.blood_group && (
                                <small>
                                  Blood Group: {patient.blood_group}
                                </small>
                              )}
                            </div>
                          </div>

                          <span
                            className={`${styles.checkbox} ${
                              selectedPatientId === patient.id
                                ? styles.checked
                                : ""
                            }`}
                          >
                            {selectedPatientId === patient.id ? "✓" : ""}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className={styles.emptyPatient}>
                        No patients found.
                      </div>
                    )}
                  </div>

                  <div className={styles.defaultPatient}>
                    <label>
                      <input
                        type="checkbox"
                        checked={makeDefaultPatient}
                        onChange={(e) =>
                          setMakeDefaultPatient(e.target.checked)
                        }
                      />

                      <span>Make this my default patient</span>
                    </label>

                    <small>
                      Skip patient selection next time and add items directly to
                      this patient.
                    </small>
                  </div>

                  <button
                    type="button"
                    className="cmn_btn w-100"
                    disabled={!selectedPatientId}
                    onClick={() => {
                      const patient = patients.find(
                        (item) => item.id === selectedPatientId,
                      );

                      if (!patient) {
                        return;
                      }

                      const selectedPatient: TempPatient = {
                        id: patient.id,

                        name: patient.patient_name,

                        gender: getGenderName(patient.gender),

                        age: patient.dob
                          ? calculateAge(patient.dob)
                          : undefined,

                        dob: patient.dob || undefined,

                        bloodGroup:
                          patient.blood_group !== null
                            ? String(patient.blood_group)
                            : undefined,

                        isNew: false,
                      };

                      if (makeDefaultPatient) {
                        saveDefaultPatient(selectedPatient);
                      }

                      // saveToTempCart(selectedPatient);
                      savePatientCart(selectedPatient);
                    }}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </PatientSelectionContext.Provider>
  );
}

export function usePatientSelection() {
  const context = useContext(PatientSelectionContext);

  if (!context) {
    throw new Error(
      "usePatientSelection must be used inside PatientSelectionProvider",
    );
  }

  return context;
}
function showAlert(arg0: { type: string; title: string; message: string; buttonText: string; }) {
  throw new Error("Function not implemented.");
}

