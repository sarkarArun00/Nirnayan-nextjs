"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import InvestigationSearchModal from "@/components/common/InvestigationSearchModal";
import styles from "./Header.module.css";
import {
  requestOtp,
  verifyOtp,
  signUp,
  requestLoginOtp,
} from "@/services/auth.service";
import {
  loginWithOtp,
  getLoggedInUser,
  logoutSession,
} from "@/actions/session.actions";
import { useAlert } from "@/components/common/Alert/AlertProvider";

import { getAllState } from "@/services/master.service";
import { getCartByUser } from "@/services/cart.service";
import { usePathname, useRouter } from "next/navigation";
import { debugAccessToken } from "@/actions/session.actions";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "bn", label: "Bengali" },
];

type LoginUser = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile_number: string;
};

type LoginResponse = {
  status?: number;
  success?: boolean;
  accessToken?: string;
  massage?: string;
  message?: string;
  data?: LoginUser | string;
};

type StateItem = {
  id: number;
  name: string;
};

type CityItem = {
  name: string;
  image: string;
  stateName: string;
};

const LOCATION_CITIES: CityItem[] = [
  {
    name: "Kolkata",
    image: "/assets/images/kolkata.png",
    stateName: "West Bengal",
  },
  {
    name: "Siliguri",
    image: "/assets/images/siliguri.png",
    stateName: "West Bengal",
  },
  {
    name: "Patna",
    image: "/assets/images/patna.png",
    stateName: "Bihar",
  },
  {
    name: "Asansol",
    image: "/assets/images/asansol.png",
    stateName: "West Bengal",
  },
  {
    name: "Assam",
    image: "/assets/images/assam.png",
    stateName: "Assam",
  },
  {
    name: "Baharampur",
    image: "/assets/images/baharampur.png",
    stateName: "West Bengal",
  },
];

export default function Header() {
  const [bannerTouched, setBannerTouched] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [otpRequested, setOtpRequested] = useState(false);

  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [timer, setTimer] = useState(20);
  const [isSignIn, setIsSignIn] = useState(false);
  const [isLocation, setIsLocation] = useState(false);
  const [isSearch, setIsSearch] = useState(false);

  const [signUpFirstName, setSignUpFirstName] = useState("");

  const [signUpLastName, setSignUpLastName] = useState("");

  const [signUpMobile, setSignUpMobile] = useState("");

  const [signUpEmail, setSignUpEmail] = useState("");

  const [signUpTerms, setSignUpTerms] = useState(false);

  const [signUpOtpRequested, setSignUpOtpRequested] = useState(false);

  const [signUpLoading, setSignUpLoading] = useState(false);

  const [signUpError, setSignUpError] = useState("");

  const [signUpSuccess, setSignUpSuccess] = useState("");

  const [signUpOtp, setSignUpOtp] = useState(["", "", "", "", "", ""]);

  const [signUpTimer, setSignUpTimer] = useState(20);
  const [stateData, setStateData] = useState([]);

  const [loginSession, setLoginSession] = useState<{
    user: LoginUser;
  } | null>(null);

  const { confirm } = useAlert();

  const [sessionLoading, setSessionLoading] = useState(true);

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const accountMenuRef = useRef<HTMLDivElement>(null);

  const [selectedStateName, setSelectedStateName] = useState("");

  const { showAlert } = useAlert();

  const [states, setStates] = useState<StateItem[]>([]);
  const LOCATION_STORAGE_KEY = "nirnayan_selected_state";

  const [selectedState, setSelectedState] = useState<StateItem | null>(null);

  const isLocationRequired = selectedState === null;

  const [locationSearch, setLocationSearch] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null);
  const [isOpens, setIsOpens] = useState(false);

  const [cartCount, setCartCount] = useState(0);

  const menuData = [
    {
      id: "company",
      label: "Company",
      content: [
        { label: "About Us", link: "/about-us" },
        { label: "Our Team", link: "/our-team" },
        // { label: "Journey", link: "/our-journey" },
        { label: "Careers With Us", link: "/career", badge: "Hiring" },
        { label: "Contact Us", link: "/contact-us" },
      ],
    },
    {
      id: "laboratory",
      label: "Laboratory",
      content: [
        { label: "Department", link: "/departments" },
        { label: "Accreditation", link: "/accreditation" },
        { label: "Quality Control", link: "/quality-control" },
        { label: "Associations", link: "/associations" },
      ],
    },
    {
      id: "quick-link",
      label: "Quick Link",
      content: [
        { label: "Book Appointment", link: "#" },
        { label: "Download Reports", link: "#" },
        { label: "FAQs", link: "/faq" },
        { label: "Media", link: "/our-media" },
        { label: "Events", link: "/events" },
        { label: "Blog", link: "https://blog.nirnayanhealthcare.com/", },
      ],
    },
    {
      id: "patients",
      label: "Patients",
      content: [
        { label: "Find a Centre", link: "/find-center" },
        // { label: "Test Reference", link: "/test-reference" },
        { label: "Test List", link: "/test-list" },
        { label: "Packages List", link: "/our-package" },
      ],
    },
  ];

  const healthFeedMessages = [
    "Your health deserves attention. Explore our health checkups.",
    "Book your next lab test with a few simple clicks.",
    "Explore lab tests and complete health checkup packages.",
    "Healthcare starts with a conversation. Ask about your testing needs.",
    "Check the preparation instructions before your lab test.",
    "Keep your prescription and booking details ready.",
    "Bring previous reports to help your doctor understand your history.",
    "Explore home sample collection for your next lab test.",
    "Plan your health checkup around your daily routine.",
    "Learn how to access your lab reports online.",
    "Have questions about a test? Get guidance before booking.",
    "Discuss your test results with your healthcare professional.",
    "Make time for your health, even on your busiest days.",
    "Find information about tests before your appointment.",
    "Keep your health records organized and easy to access.",
    "Explore checkup options for you and your family.",
    "Ask your doctor which screenings are appropriate for you.",
    "Tell your healthcare professional about medicines you take.",
    "Check whether your selected test requires fasting.",
    "Understand your booking details before sample collection.",
    "A little preparation can make your appointment feel easier.",
    "Take the next step in your healthcare journey. Explore our tests.",
    "Know your test. Know your preparation. Arrive with confidence.",
    "Your questions matter. Ask for help understanding your report.",
    "Put your health on your calendar. Plan your next appointment.",
  ];

  const [activeFeedIndex, setActiveFeedIndex] = useState(0);

  const updateCartCount = async () => {
    try {
      const response = await getCartByUser();

      if (response?.status === 1 && Array.isArray(response.data)) {
        const investigationCount = response.data.reduce((total, group) => {
          if ("investigation" in group && Array.isArray(group.investigation)) {
            return total + group.investigation.length;
          }

          return total;
        }, 0);

        setCartCount(investigationCount);
      } else {
        setCartCount(0);
      }
    } catch (error) {
      console.error("Cart count fetch error:", error);
      setCartCount(0);
    }
  };

  useEffect(() => {
    if (!loginSession) {
      setCartCount(0);
      return;
    }

    void updateCartCount();

    const handleCartUpdated = () => {
      void updateCartCount();
    };

    window.addEventListener("cartUpdated", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
    };
  }, [loginSession]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveFeedIndex(
        (previousIndex) => (previousIndex + 1) % healthFeedMessages.length,
      );
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const handleChangeSignUpMobile = () => {
    // Allow user to edit the mobile number again
    setSignUpOtpRequested(false);

    // Clear previously entered OTP
    setSignUpOtp(["", "", "", "", "", ""]);

    // Reset OTP countdown
    setSignUpTimer(20);

    // Clear messages
    setSignUpError("");
    setSignUpSuccess("");
  };

  useEffect(() => {
    const handleScroll = () => {
      const header = headerRef.current;
      const banner = document.querySelector(".banner_wrap");
      if (!header || !banner) return;
      setBannerTouched(
        banner.getBoundingClientRect().bottom <=
        header.getBoundingClientRect().bottom,
      );
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!signUpOtpRequested || signUpTimer <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setSignUpTimer((previous) => previous - 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [signUpOtpRequested, signUpTimer]);

  useEffect(() => {
    if (!otpRequested || timer <= 0) {
      return;
    }

    const interval = setInterval(() => {
      setTimer((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [otpRequested, timer]);

  useEffect(() => {
    const checkToken = async () => {
      const result = await debugAccessToken();

      console.log("Access Token:", result.accessToken);
    };

    void checkToken();
  }, []);

  // Google Translate
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .goog-te-banner-frame, 
      .skiptranslate,
      iframe.goog-te-banner-frame {
        display: none !important;
      }
      body {
        top: 0px !important;
        position: static !important;
      }
      .goog-te-gadget-icon {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    const addGoogleTranslateScript = () => {
      if (document.getElementById("google-translate-script")) return;
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: LANGUAGES.map((l) => l.code).join(","),
            autoDisplay: false,
          },
          "google_translate_element",
        );
      };
    };

    addGoogleTranslateScript();
  }, []);

  const handleCitySelect = (city: CityItem) => {
    const normalizeName = (value: string) => value.trim().toLowerCase();

    const matchedState = states.find(
      (state) => normalizeName(state.name) === normalizeName(city.stateName),
    );

    if (!matchedState) {
      showAlert({
        type: "warning",
        title: "Location Unavailable",
        message: `${city.stateName} is not available in the current location list.`,
        autoClose: 2500,
      });

      return;
    }

    // Keep local UI state in sync before refresh.
    setSelectedState(matchedState);
    setSelectedStateName(matchedState.name);

    // Persist the selected state. localStorage.setItem is synchronous,
    // so the value is available immediately after the page reloads.
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(matchedState));

    console.log("Selected City:", city.name);
    console.log("Selected State:", matchedState.name);
    console.log("Selected State ID:", matchedState.id);

    setLocationSearch("");
    setIsLocation(false);

    // Refresh the complete application so all pages/components/services
    // start again with the newly selected state from localStorage.
    window.location.reload();
  };

  /* ================================
      GET BANNERS
   ================================= */
  useEffect(() => {
    const loadStates = async () => {
      try {
        const response = await getAllState();

        // console.log("State API Response:", response);

        let stateList: StateItem[] = [];

        // API directly returns [...]
        if (Array.isArray(response)) {
          stateList = response;
        }

        // Also support { data: [...] }
        else if (
          typeof response === "object" &&
          response !== null &&
          "data" in response &&
          Array.isArray((response as { data?: unknown }).data)
        ) {
          stateList = (
            response as {
              data: StateItem[];
            }
          ).data;
        }

        // console.log("FINAL STATE LIST:", stateList);

        setStates(stateList);
      } catch (error) {
        console.error("State API Error:", error);

        setStates([]);
      }
    };

    void loadStates();
  }, []);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem(LOCATION_STORAGE_KEY);

      // Location is mandatory. Keep the modal open until the user
      // selects one of the supported locations.
      if (!savedState) {
        setSelectedState(null);
        setSelectedStateName("");
        setIsLocation(true);
        return;
      }

      const parsedState = JSON.parse(savedState) as StateItem;

      const isValidSavedState =
        parsedState &&
        typeof parsedState.id === "number" &&
        Number.isFinite(parsedState.id) &&
        typeof parsedState.name === "string" &&
        parsedState.name.trim().length > 0;

      if (isValidSavedState) {
        setSelectedState(parsedState);
        setSelectedStateName(parsedState.name);
        setIsLocation(false);
        return;
      }

      // Invalid/stale localStorage value should behave exactly like
      // no location being selected.
      localStorage.removeItem(LOCATION_STORAGE_KEY);
      setSelectedState(null);
      setSelectedStateName("");
      setIsLocation(true);
    } catch (error) {
      console.error("Unable to restore selected state:", error);

      localStorage.removeItem(LOCATION_STORAGE_KEY);
      setSelectedState(null);
      setSelectedStateName("");
      setIsLocation(true);
    }
  }, []);

  const toggleLang = () => {
    setLangOpen((prev) => !prev);
  };

  const pathname = usePathname();

  useEffect(() => {
    const loadLoggedInUser = async () => {
      try {
        const user = await getLoggedInUser();

        if (user) {
          setLoginSession({
            user,
          });

          console.log("Logged-in User:", user);
        } else {
          setLoginSession(null);

          console.log("No user logged in");
        }
      } catch (error) {
        console.error("Unable to load logged-in user:", error);

        setLoginSession(null);
      }
    };

    // Initial load + route change
    void loadLoggedInUser();

    // Reload when browser gets focus
    const handleFocus = () => {
      void loadLoggedInUser();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isAccountMenuOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isAccountMenuOpen]);

  useEffect(() => {
    let active = true;

    const restoreLoginSession = async () => {
      try {
        const user = await getLoggedInUser();

        if (!active) return;

        if (user) {
          setLoginSession({ user });
        } else {
          setLoginSession(null);
        }
      } catch (error) {
        if (active) {
          setLoginSession(null);
        }

        console.error("Unable to restore login session");
      } finally {
        if (active) {
          setSessionLoading(false);
        }
      }
    };

    void restoreLoginSession();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      const accepted = await confirm({
        title: "Logout Confirmation",
        message: "Are you sure you want to log out?",
        confirmText: "Yes, Logout",
        cancelText: "Cancel",
      });

      if (!accepted) return;
      // Clear the secure session cookie
      await logoutSession();

      // Clear local UI state
      setLoginSession(null);
      setMobileNumber("");
      setOtp(["", "", "", "", "", ""]);
      setOtpRequested(false);
      setTimer(20);

      setError("");
      setSuccessMessage("");

      setIsAccountMenuOpen(false);
      setIsOpen(false);
      setIsSignIn(false);

      // showAlert({
      //   type: "success",
      //   title: "Logged Out",
      //   message: "You have successfully logged out.",
      //   autoClose: 1500,
      // });
    } catch {
      showAlert({
        type: "error",
        title: "Logout Failed",
        message: "Unable to log out. Please try again.",
        autoClose: 3000,
      });
    }
  };

  // Google Translate

  // Ctrl + K Search Function
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearch((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsSearch(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleSearch = () => setIsSearch(true);
    window.addEventListener("searchModal", handleSearch);
    return () => {
      window.removeEventListener("searchModal", handleSearch);
    };
  }, []);
  // Ctrl + K Search Function

  const [loginOtp, setLoginOtp] = useState("");
  const handleGetLoginOtp = async () => {
    setError("");
    setSuccessMessage("");

    const mobile = mobileNumber.trim();

    if (!mobile) {
      setError("Please enter your mobile number.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      showAlert({
        type: "warning",
        title: "Invalid Mobile Number",
        message: "Please enter a valid 10-digit mobile number.",
        buttonText: "OK",
      });
      return;
    }

    try {
      setLoading(true);

      const response: any = await requestLoginOtp(mobile);
      console.log("Request OTP Response:", response);
      const result = response as LoginResponse | null;
      setLoginOtp(response?.otpDets.otp);
      if (result?.status == 1) {
        setOtpRequested(true);
        setTimer(20);

        showAlert({
          type: "success", // "warning" or "error"
          title: "Sent",
          message: "OTP sent successfully.",
          autoClose: 1000,
        });
      } else if (result?.status == 0) {
        const errorMessage =
          typeof result?.data === "string"
            ? result.data
            : "OTP verification failed. Please try again.";

        showAlert({
          type: "warning",
          title: "Login Failed",
          message: errorMessage,
          buttonText: "OK",
          autoClose: 3000,
        });
      }
    } catch (error: unknown) {
      console.error("Request OTP Error:", error);
      if (error instanceof Error) {
        setError(error.message);
      } else {
        showAlert({
          type: "error",
          title: "Unable to send OTP",
          message:
            error instanceof Error
              ? error.message
              : "Unable to send OTP. Please try again.",
          buttonText: "Try Again",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...otp];

    updatedOtp[index] = digit;

    setOtp(updatedOtp);

    if (digit && index < 5) {
      const nextInput = document.getElementById(`digit-${index + 2}`);

      nextInput?.focus();
    }
  };

  const handleSelect = (langCode: string) => {
    setSelectedLang(langCode);
    setLangOpen(false);
    document.cookie = `googtrans=/en/${langCode}; path=/; domain=${window.location.hostname}`;
    document.cookie = `googtrans=/en/${langCode}; path=/;`;
    const selectElem = document.querySelector(
      ".goog-te-combo",
    ) as HTMLSelectElement;
    if (selectElem) {
      selectElem.value = langCode;
      selectElem.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  // Signup OTP start
  const handleSignUpGetOtp = async () => {
    setSignUpError("");
    setSignUpSuccess("");

    const mobile = signUpMobile.trim();

    if (!mobile) {
      showAlert({
        type: "warning",
        title: "Mobile No. Required",
        message: "Please enter your mobile number.",
        autoClose: 1000,
      });
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      showAlert({
        type: "warning",
        title: "Invalid Mobile Number",
        message: "Please enter a valid 10-digit mobile number.",
        buttonText: "OK",
      });

      return;
    }

    try {
      setSignUpLoading(true);
      const response = await requestOtp(mobile);

      if (typeof response === "object" && response !== null) {
        const result = response as {
          status?: number;
          success?: boolean;
          data?: unknown;
          message?: string;
        };

        if (result.status === 0 || result.success === false) {
          const message =
            typeof result.data === "string"
              ? result.data
              : typeof result.message === "string"
                ? result.message
                : "Unable to send OTP.";

          setSignUpError(message);

          return;
        }
      }

      setSignUpOtp(["", "", "", "", "", ""]);

      setSignUpOtpRequested(true);

      setSignUpTimer(20);

      // setSignUpSuccess("OTP sent successfully.");
      showAlert({
        type: "success",
        title: "OTP Sent",
        message: "OTP sent successfully.",
        autoClose: 1000,
      });
    } catch (error: unknown) {
      showAlert({
        type: "error",
        title: "Request Failed",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        buttonText: "Try Again",
      });
    } finally {
      setSignUpLoading(false);
    }
  };
  // Signup OTP end

  const handleSignUpOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...signUpOtp];

    updatedOtp[index] = digit;

    setSignUpOtp(updatedOtp);

    setSignUpError("");

    if (digit && index < 5) {
      const nextInput = document.getElementById(`signup-digit-${index + 2}`);

      nextInput?.focus();
    }
  };

  // Signup Start
  const handleRegister = async () => {
    setSignUpError("");
    setSignUpSuccess("");

    const firstName = signUpFirstName.trim();

    const lastName = signUpLastName.trim();

    const mobile = signUpMobile.trim();

    const email = signUpEmail.trim().toLowerCase();

    const otp = signUpOtp.join("");

    if (!firstName) {
      setSignUpError("Please enter your first name.");
      return;
    }

    if (!lastName) {
      setSignUpError("Please enter your last name.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setSignUpError("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!signUpOtpRequested) {
      setSignUpError("Please request OTP first.");
      return;
    }

    if (otp.length !== 6) {
      setSignUpError("Please enter the complete 6 digit OTP.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setSignUpError("Please enter a valid email address.");
      return;
    }

    if (!signUpTerms) {
      setSignUpError("Please accept the Terms & Conditions.");
      return;
    }

    try {
      setSignUpLoading(true);

      const payload = {
        first_name: firstName,
        last_name: lastName,
        email,
        mobileNumber: mobile,
        otp: otp,
      };

      const response = await signUp(payload);

      const result =
        typeof response === "object" && response !== null
          ? (response as {
            data?: unknown;
            status?: number;
            success?: boolean;
            message?: string;
          })
          : null;

      // SIGNUP SUCCESS
      if (result?.status === 1 && result.success === true) {
        // Prefill mobile number in Login popup
        setMobileNumber(mobile);
        showAlert({
          type: "success",
          title: "Registration Successful!",
          message:
            "Your account has been created successfully. Please sign in to continue.",
          buttonText: "Continue",
          autoClose: 2000,
        });
        // Reset Login OTP state
        setOtpRequested(false);
        setOtp(["", "", "", "", "", ""]);
        setTimer(20);
        setError("");
        setSuccessMessage("");

        // Clear Signup form
        setSignUpFirstName("");
        setSignUpLastName("");
        setSignUpMobile("");
        setSignUpEmail("");
        setSignUpTerms(false);
        setSignUpOtp(["", "", "", "", "", ""]);
        setSignUpOtpRequested(false);
        setSignUpTimer(20);
        setSignUpError("");
        setSignUpSuccess("");

        // Close Signup popup
        setIsSignIn(false);

        // Open Login popup
        setIsOpen(true);

        return;
      } else {
        showAlert({
          type: "error",
          title: "Registration Failed!",
          message: "Unable to register. Please try again.",
          buttonText: "Ok",
          autoClose: 2000,
        });
      }

      // SIGNUP FAILURE
      const message =
        typeof result?.data === "string"
          ? result.data
          : typeof result?.message === "string"
            ? result.message
            : "Registration failed. Please try again.";

      setSignUpError(message);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setSignUpError(error.message);
      } else {
        setSignUpError("Unable to register. Please try again.");
      }
    } finally {
      setSignUpLoading(false);
    }
  };
  // Signup End

  // Login Start
  const handleVerifyOtp = async () => {
    setError("");
    setSuccessMessage("");

    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      showAlert({
        type: "warning",
        title: "Incomplete OTP",
        message: "Please enter the complete 6 digit OTP.",
        autoClose: 2000,
      });

      return;
    }

    try {
      setLoading(true);

      // Verify OTP and save secure session
      const result = await loginWithOtp(mobileNumber.trim(), otpValue);

      if (!result.success) {
        showAlert({
          type: "warning",
          title: "Login Failed",
          message: result.message,
          buttonText: "OK",
          autoClose: 3000,
        });

        return;
      }

      // Keep only user information in React state
      setLoginSession({
        user: result.user,
      });

      // Reset login form
      setOtpRequested(false);
      setOtp(["", "", "", "", "", ""]);
      setTimer(20);

      setError("");
      setSuccessMessage("");

      // Close login modal
      setIsOpen(false);
      setIsAccountMenuOpen(false);

      // Success alert
      showAlert({
        type: "success",
        title: "Login Successful!",
        message: `Welcome back, ${result.user.first_name}!`,
        buttonText: "Continue",
        autoClose: 2000,
      });
    } catch (error: unknown) {
      showAlert({
        type: "error",
        title: "Login Error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  // Login End
  // For More Menu Start
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpens(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleAccordion = (index: number) => {
    setMobileOpenIndex((previous) => (previous === index ? null : index));
  };
  // For More Menu End
  // Fixbar ts start
  const [showFixbar, setShowFixbar] = useState(true);
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowFixbar(currentScrollY <= 10 || currentScrollY < lastScrollY);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // Fixbar ts end

  // for profile page call sign in up modal
  useEffect(() => {
    const handleAuthModal = (event: Event) => {
      const { detail } = event as CustomEvent<"login" | "signup">;
      if (detail === "login") {
        setIsSignIn(false);
        setIsOpen(true);
      } else if (detail === "signup") {
        setIsOpen(false);
        setIsSignIn(true);
      }
    };
    window.addEventListener("authModal", handleAuthModal);
    return () => {
      window.removeEventListener("authModal", handleAuthModal);
    };
  }, []);
  // for profile page call sign in up modal

  const NavIcon = ({ active, activeIcon, inactiveIcon, alt }: any) => (
    <Image src={active ? activeIcon : inactiveIcon} alt={alt} width={24} height={24} />
  );
  return (
    <>
      <header
        ref={headerRef}
        className={`${styles["main-header"]} ${bannerTouched ? styles["banner-touched"] : ""}`}
      >
        <div className={styles["top-wrap"]}>
          <img src="/assets/images/bell.svg" alt="Notification Bell" />

          <p className="d-none d-lg-block">
            <span>{healthFeedMessages[activeFeedIndex]}</span>{" "}
            <Link href="/test-list">
              Book Test{" "}
              <img src="/assets/images/right-arrow.svg" alt="Right Arrow" />
            </Link>
          </p>

          <p className="d-block d-lg-none">
            <span>{healthFeedMessages[activeFeedIndex]}</span>{" "}
            <Link href="/test-list">
              Book Test{" "}
              <img src="/assets/images/right-arrow.svg" alt="Right Arrow" />
            </Link>
          </p>
        </div>
        <div className={styles["btm-wrap"]}>
          <div className={styles["lt-side"]}>
            {/* Logo Link */}
            <Link href="/" className={styles.logo}>
              <div className={styles.img}>
                <img src="/assets/images/logo.png" alt="Nirnayan Logo" />
              </div>
              <div className={styles.text}>
                <span className={styles.notranslate} translate="no">
                  Nirnayan
                </span>
              </div>
            </Link>

            {/* Location Selector */}
            <div
              className={styles["location"]}
              onClick={() => setIsLocation(true)}
            >
              <div className={styles["loc_icon"]}>
                <img src="/assets/images/location.png" alt="" />
              </div>
              {/* <i className="fa-solid fa-location-dot location-icon"></i> */}
              <div className={styles["loc_text"]}>
                <h6>Current Location</h6>
                <h4>
                  {selectedState?.name || "Select Location"} ...
                  <i className="fa-solid fa-chevron-down"></i>
                </h4>
                {/* <i className="fa-solid fa-chevron-down"></i> */}
              </div>
            </div>

            {/* Hidden Block */}
            <div className={styles["hidden-block"]}>
              <div
                className={styles["loc-in"]}
                onClick={() => setIsLocation(true)}
              >
                <i className="fa-solid fa-location-dot location-icon"></i>
                <h4>{selectedState?.name || "Select Location"}</h4>
                <i className="fa-solid fa-chevron-down"></i>
              </div>

              <div className={styles["test-search"]} onClick={() => setIsSearch(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsSearch(true);
                  }
                }}>
                <div className={styles.divider}></div>
                <div
                  className="d-flex align-items-center flex-grow-1"
                >
                  <span className={styles["search-text"]}>Search for</span>
                </div>
                <div className="d-flex align-items-center">
                  <img src="/assets/images/rx.svg" alt="Rx Icon" />
                  <div className={styles.divider}></div>
                  <div className={styles.shortcut}>Ctrl+K</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles["rt-side"]}>
            <div className={styles.navigation}>
              <ul className={styles.navList}>
                <li className={pathname === "/test-list" ? styles.active : ""}>
                  <Link href="/test-list">
                    <img src="/assets/images/blood.svg" alt="Test Icon" /> Test
                  </Link>
                </li>
                <li
                  className={pathname === "/our-package" ? styles.active : ""}
                >
                  <Link href="/our-package">
                    <img src="/assets/images/package.svg" alt="Package Icon" />{" "}
                    Packages
                  </Link>
                </li>
              </ul>
            </div>

            <div
              className={styles["more-btns"]}
              onMouseEnter={() => setIsOpens(true)}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>
                More
                <i className={`fa-solid fa-chevron-down ${isOpens ? styles["rotate-arrow"] : ""}`} />
              </a>
            </div>

            <div
              className={`${styles.lang_switcher} lang-switcher ${langOpen ? "open" : ""}`}
            >
              <button
                type="button"
                className={styles.lang_trigger}
                onClick={toggleLang}
              >
                <img
                  src="/assets/images/lang-switch.svg"
                  alt="Language Switcher"
                />
                <i className="fa-solid fa-chevron-down"></i>
              </button>

              {langOpen && (
                <div className={styles.lang_dropdown}>
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={`${styles["lang-item"]} ${selectedLang === lang.code ? styles.active : ""}`}
                      onClick={() => handleSelect(lang.code)}
                    >
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!sessionLoading && loginSession && (
              <div className={styles["cart-wrap"]}>
                <Link href="/cart">
                  <i className="fa-solid fa-cart-shopping"></i>

                  <span className={styles["number"]}>
                    <span className={styles.cartCount}>{cartCount}</span>
                  </span>
                </Link>
              </div>
            )}

            {/* USER ACCOUNT DROPDOWN */}
            <div className={`user ${styles.user}`} ref={accountMenuRef}>
              <div className={styles.accountDropdown}>
                {/* ACCOUNT TRIGGER */}

                <button
                  type="button"
                  className={styles.accountTrigger}
                  onClick={() => setIsAccountMenuOpen((previous) => !previous)}
                  aria-expanded={isAccountMenuOpen}
                  disabled={sessionLoading}
                  aria-controls="header-account-menu"
                  aria-label={
                    loginSession ? "Open profile menu" : "Open account menu"
                  }
                >
                  {loginSession ? (
                    <span className={styles.accountAvatar}>
                      {loginSession.user.first_name
                        ?.trim()
                        .charAt(0)
                        .toUpperCase() || "U"}
                    </span>
                  ) : (
                    // <span className={styles.guestAvatar}>
                    <img src="/assets/images/user.png" alt="" />
                    // </span>
                  )}

                  {/* <i className="fa-solid fa-chevron-down" /> */}
                </button>

                {/* DROPDOWN CONTENT */}

                {!sessionLoading && isAccountMenuOpen && (
                  <div
                    id="header-account-menu"
                    className={styles.dropdown_menu}
                  >
                    {loginSession ? (
                      <>
                        <Link
                          href="/profile"
                          onClick={() => setIsAccountMenuOpen(false)}
                        >
                          <img src="/assets/images/profile.svg" alt="" />
                          My Profile
                        </Link>

                        <Link
                          href="/my-orders"
                          onClick={() => setIsAccountMenuOpen(false)}
                        >
                          <img src="/assets/images/orders.svg" alt="" />
                          My Order
                        </Link>

                        <Link
                          href="/upload-prescription"
                          onClick={() => setIsAccountMenuOpen(false)}
                        >
                          <img src="/assets/images/rx.svg" alt="" />
                          Prescriptions
                        </Link>

                        <Link
                          href="#"
                          onClick={() => {
                            setIsAccountMenuOpen(false);
                            handleLogout();
                          }}
                        >
                          <img src="/assets/images/logout.svg" alt="" />
                          Logout
                        </Link>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className={styles.accountMenuButton}
                          onClick={() => {
                            setIsAccountMenuOpen(false);
                            setIsSignIn(false);
                            setIsOpen(true);
                          }}
                        >
                          <img src="/assets/images/sign-in.svg" alt="" />
                          <span>Sign In</span>
                        </button>

                        <button
                          type="button"
                          className={styles.accountMenuButton}
                          onClick={() => {
                            setIsAccountMenuOpen(false);
                            setIsOpen(false);
                            setIsSignIn(true);
                          }}
                        >
                          <img src="/assets/images/log-in.svg" alt="" />
                          <span>Sign Up</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsOpens((prev) => !prev)}
            className={`d-block d-xl-none ${styles.mob_menu}`}
          >
            <img src="/assets/images/menu-icon.svg" alt="" />
          </button>
        </div>

        <div className={`${styles["mob-show"]} d-block d-md-none`}>
          <div className="d-flex align-items-center justify-content-between">
            <div className={styles["location-mob"]} onClick={() => setIsLocation(true)}>
              <div className={styles["loc_icon"]}>
                <img src="/assets/images/location.png" alt="" />
              </div>
              <div className={styles["loc_text"]}>
                <h6>Current Location</h6>
                <h4>
                  {selectedState?.name || "Select Location"} ...
                  <i className="fa-solid fa-chevron-down"></i>
                </h4>
              </div>
            </div>
            <Link href="#" className={styles['wp-btn-mob']}><i className="fa-brands fa-whatsapp"></i></Link>
          </div>
          <div className={styles["test-search-mob"]}>
            <div
              className="d-flex align-items-center flex-grow-1"
              onClick={() => setIsSearch(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsSearch(true);
                }
              }}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              <span className={styles["search-text"]}>Search for</span>
            </div>
            <button className={styles['mic-mob']}><i className="fa-solid fa-microphone"></i></button>
          </div>
        </div>
        <div
          ref={menuRef}
          className={`${styles.sub_menu} ${isOpens ? styles.show : ""}`}
        >
          <div className="container d-flex align-items-center justify-content-between pb-2">
            <div className={`${styles.moblogo} d-flex d-md-none align-items-center`}>
              <img src="/assets/images/logo.png" alt="" />
              <h4>Nirnayan</h4>
            </div>
            <button
              className={styles.close_btn}
              onClick={() => setIsOpens(false)}
            >
              <i className="fa-solid fa-x"></i>
            </button>
          </div>
          <div className="container">
            <div className={`row ${styles.row}`}>
              <div
                className={`col-xl-4 col-lg-12 col-md-12 col-sm-12 ${styles.menu_column}`}
              >
                <h2>Explore More</h2>
                <h4>Everything you need, all in one place.</h4>
                <p>
                  Explore our wide range of healthcare services, diagnostic
                  solutions, health packages, and helpful resources, all in one
                  place. Find everything you need to make your healthcare
                  journey simple, convenient, and hassle-free.
                </p>
              </div>
              <div
                className={`col-xl-4 col-lg-6 col-md-6 col-sm-12 ${styles.menu_column}`}
              >
                <div className={styles.flex_wrap}>
                  <ul className={styles.sidebar}>
                    {menuData.map((item, index) => {
                      const isActive = activeIndex === index;
                      return (
                        <li
                          key={item.id}
                          className={`${styles.menuItem} ${isActive ? styles.active : ""}`}
                          onMouseEnter={() => setActiveIndex(index)}
                        >
                          <span>{item.label}</span>
                          <span className={styles.arrow}>
                            {isActive ? (
                              // <i className="fa-solid fa-arrow-right"></i>
                              <i className="fa-solid fa-chevron-right"></i>
                            ) : (
                              <i className="fa-solid fa-chevron-right"></i>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <ul className={styles.linkList}>
                    {menuData[activeIndex]?.content.map((linkItem, i) => {
                      const isActive = pathname === linkItem.link;
                      return (
                        <li
                          key={i}
                          className={`${styles.linkRow} ${isActive ? styles.active : ""}`}
                        >
                          <Link
                            href={linkItem.link}
                            onClick={() => setIsOpens(false)}
                            className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                          >
                            {linkItem.label}
                          </Link>
                          {linkItem.badge && (
                            <span className={styles.badge}>
                              {linkItem.badge}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className={styles.accordionContainer}>
                  {menuData.map((item, index) => {
                    const isOpen = mobileOpenIndex === index;

                    return (
                      <div key={item.id} className={styles.accordionItem}>
                        <button
                          type="button"
                          className={`${styles.accordionHeader} ${isOpen ? styles.activeHeader : ""
                            }`}
                          onClick={() => toggleAccordion(index)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.label}</span>

                          <span className={styles.accordionIcon}>
                            <i
                              className={`fa-solid ${isOpen ? "fa-chevron-up" : "fa-chevron-down"
                                }`}
                            />
                          </span>
                        </button>

                        <ul
                          className={`${styles.linkList} ${isOpen ? styles.open : ""
                            }`}
                        >
                          {item.content.map((linkItem, i) => (
                            <li key={i} className={styles.mobileLinkRow}>
                              <a
                                href={linkItem.link}
                                onClick={() => {
                                  setIsOpens(false);
                                  setMobileOpenIndex(null);
                                }}
                                className={styles.mobileNavLink}
                              >
                                {linkItem.label}
                              </a>

                              {linkItem.badge && (
                                <span className={styles.badge}>
                                  {linkItem.badge}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 d-block d-md-none">
                {!sessionLoading && loginSession && (
                  <div className={styles.log_menu}>
                    <ul>
                      <li>
                        <Link
                          href="/my-orders"
                          onClick={() => {
                            setIsOpens(false);
                            setMobileOpenIndex(null);
                          }}
                        >
                          My Order
                        </Link>
                      </li>

                      <li>
                        <Link
                          href="/upload-prescription"
                          onClick={() => {
                            setIsOpens(false);
                            setMobileOpenIndex(null);
                          }}
                        >
                          Prescriptions
                        </Link>
                      </li>

                      <li>
                        <Link
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsOpens(false);
                            setMobileOpenIndex(null);
                            handleLogout();
                          }}
                        >
                          Logout
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
              <div
                className={`col-xl-4 col-lg-6 col-md-6 col-sm-12 ${styles.menu_column}`}
              >
                <div className={styles.video}>
                  <img src="/assets/images/video.jpg" alt="" />
                  <i className="fa-solid fa-circle-play"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sign Up Modal Start */}
      {isSignIn && (
        <div
          className={`is-logged ${isSignIn ? "active" : ""}`}
          onClick={() => setIsSignIn(false)}
        >
          <div className="inn" onClick={(e) => e.stopPropagation()}>
            <div className="row align-items-center">
              {/* LEFT IMAGE */}

              <div className="col-lg-6 col-sm-12">
                <div className="img">
                  <img src="/assets/images/log-img.png" alt="Sign Up" />
                </div>
              </div>

              {/* SIGNUP FORM */}

              <div className="col-lg-6 col-sm-12">
                <div className="text mt-4 mt-lg-0">
                  <h3>Sign Up</h3>

                  <div className="row">
                    {/* FIRST NAME */}

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      <div className="block">
                        <label className="lbl">
                          First Name
                          <span>*</span>
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          placeholder="First Name"
                          value={signUpFirstName}
                          onChange={(e) => {
                            setSignUpFirstName(e.target.value);

                            setSignUpError("");
                          }}
                        />
                      </div>
                    </div>

                    {/* LAST NAME */}

                    <div className="col-lg-6 col-md-12 col-sm-12">
                      <div className="block">
                        <label className="lbl">
                          Last Name
                          <span>*</span>
                        </label>

                        <input
                          type="text"
                          className="form-control"
                          placeholder="Last Name"
                          value={signUpLastName}
                          onChange={(e) => {
                            setSignUpLastName(e.target.value);

                            setSignUpError("");
                          }}
                        />
                      </div>
                    </div>

                    {/* MOBILE */}

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <div className="block">
                        <label className="lbl">
                          Mobile Number
                          <span>*</span>
                        </label>

                        <div className="position-relative">
                          <input
                            type="tel"
                            placeholder="Enter 10-digit mobile number"
                            className="form-control"
                            maxLength={10}
                            value={signUpMobile}
                            disabled={signUpOtpRequested}
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, "");

                              setSignUpMobile(value);

                              setSignUpError("");
                            }}
                          />

                          <button
                            type="button"
                            id="otpButton"
                            onClick={
                              signUpOtpRequested
                                ? handleChangeSignUpMobile
                                : handleSignUpGetOtp
                            }
                            disabled={
                              signUpLoading ||
                              (!signUpOtpRequested &&
                                signUpMobile.length !== 10)
                            }
                          >
                            {signUpLoading
                              ? "Sending..."
                              : signUpOtpRequested
                                ? "Change Number"
                                : "Get OTP"}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* OTP SECTION */}

                    {signUpOtpRequested && (
                      <div className="col-lg-12 col-md-12 col-sm-12">
                        <h5>Enter Your OTP</h5>

                        <div className="digit-group">
                          {signUpOtp.map((digit, index) => (
                            <input
                              key={index}
                              type="tel"
                              id={`signup-digit-${index + 1}`}
                              name={`signup-digit-${index + 1}`}
                              value={digit}
                              maxLength={1}
                              required
                              onChange={(e) =>
                                handleSignUpOtpChange(index, e.target.value)
                              }
                            />
                          ))}
                        </div>

                        <div className="otpRequested">
                          {signUpTimer > 0 ? (
                            <p>
                              Time Remaining: <span>{signUpTimer} sec</span>
                            </p>
                          ) : (
                            <p>OTP expired.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* EMAIL */}

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <div className="block">
                        <label className="lbl">
                          Email Address
                          <span>*</span>
                        </label>

                        <input
                          type="email"
                          placeholder="Enter your email address"
                          className="form-control"
                          value={signUpEmail}
                          onChange={(e) => {
                            setSignUpEmail(e.target.value);

                            setSignUpError("");
                          }}
                        />
                      </div>
                    </div>

                    {/* TERMS */}

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <label className="check-custom">
                        <input
                          type="checkbox"
                          checked={signUpTerms}
                          onChange={(e) => setSignUpTerms(e.target.checked)}
                        />

                        <span className="checkmark" />

                        <span className="sp-lbl">
                          I agree to the{" "}
                          <a href="#" onClick={(e) => e.preventDefault()}>
                            Terms & Conditions
                          </a>
                        </span>
                      </label>
                    </div>

                    {/* ERROR */}

                    {signUpError && (
                      <div className="col-12">
                        <p
                          style={{
                            color: "#d92d20",
                            marginTop: "10px",
                            marginBottom: "10px",
                          }}
                        >
                          {signUpError}
                        </p>
                      </div>
                    )}

                    {/* SUCCESS */}

                    {signUpSuccess && (
                      <div className="col-12">
                        <p
                          style={{
                            color: "#16803c",
                            marginTop: "10px",
                            marginBottom: "10px",
                          }}
                        >
                          {signUpSuccess}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* REGISTER */}

                  <button
                    type="button"
                    className="cmn_btn w-100"
                    onClick={handleRegister}
                    disabled={signUpLoading}
                  >
                    {signUpLoading ? "Registering..." : "Register"}
                  </button>

                  {/* SIGN IN */}

                  <p className="text-center mt-3">
                    I already have an account
                    {" | "}
                    <a
                      href="#"
                      className="sign-text"
                      onClick={(e) => {
                        e.preventDefault();

                        setIsSignIn(false);

                        setIsOpen(true);
                      }}
                    >
                      Sign In
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Sign Up Modal End */}

      {/* Sign In Modal Start */}
      {isOpen && (
        <div
          className={`is-logged ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(false)}
        >
          <div className="inn" onClick={(e) => e.stopPropagation()}>
            <div className="row align-items-center">
              {/* LEFT IMAGE */}

              <div className="col-lg-6 col-sm-12">
                <div className="img">
                  <img src="/assets/images/log-img.png" alt="Login" />
                </div>
              </div>

              {/* RIGHT LOGIN */}

              <div className="col-lg-6 col-sm-12">
                <div className="text mt-4 mt-lg-0">
                  <h3>
                    Sign in to your account
                    {loginOtp && (
                      <span style={{ color: "red" }}> - {loginOtp}</span>
                    )}
                  </h3>

                  <p>
                    View your reports and upcoming health checkups at one place.
                  </p>

                  <div className="row">
                    {/* MOBILE NUMBER */}

                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <div className="block">
                        <label className="lbl">
                          Mobile Number
                          <span>*</span>
                        </label>

                        <input
                          type="tel"
                          placeholder="Enter 10-digit mobile number"
                          className="form-control"
                          value={mobileNumber}
                          maxLength={10}
                          disabled={loading || otpRequested}
                          onChange={(event) => {
                            const value = event.target.value.replace(/\D/g, "");

                            setMobileNumber(value);

                            setError("");
                            setSuccessMessage("");
                          }}
                        />
                      </div>
                    </div>

                    {/* ERROR */}

                    {error && (
                      <div className="col-12">
                        <p
                          style={{
                            color: "#d92d20",
                            marginTop: "8px",
                            marginBottom: "8px",
                          }}
                        >
                          {error}
                        </p>
                      </div>
                    )}

                    {/* SUCCESS */}

                    {successMessage && (
                      <div className="col-12">
                        <p
                          style={{
                            color: "#16803c",
                            marginTop: "8px",
                            marginBottom: "8px",
                          }}
                        >
                          {successMessage}
                        </p>
                      </div>
                    )}

                    {/* OTP SECTION */}

                    {otpRequested && (
                      <div className="col-lg-12 col-md-12 col-sm-12">
                        <h5>Enter Your OTP</h5>

                        <div className="digit-group">
                          {otp.map((digit, index) => (
                            <input
                              key={index}
                              type="tel"
                              id={`digit-${index + 1}`}
                              name={`digit-${index + 1}`}
                              value={digit}
                              maxLength={1}
                              required
                              onChange={(event) =>
                                handleOtpChange(index, event.target.value)
                              }
                            />
                          ))}
                        </div>

                        <div className="otpRequested">
                          {timer > 0 ? (
                            <p>
                              Time Remaining: <span>{timer} sec</span>
                            </p>
                          ) : (
                            <p>OTP expired. You can request another OTP.</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* GET OTP */}

                  {!otpRequested && (
                    <button
                      type="button"
                      className="cmn_btn w-100"
                      onClick={handleGetLoginOtp}
                      disabled={loading || mobileNumber.length !== 10}
                    >
                      {loading ? "Sending OTP..." : "Get OTP"}
                    </button>
                  )}

                  {/* OTP RECEIVED */}

                  {loginSession && (
                    <span>Welcome, {loginSession.user.first_name}</span>
                  )}

                  {otpRequested && (
                    <button
                      type="button"
                      className="cmn_btn w-100"
                      onClick={handleVerifyOtp}
                      disabled={loading || otp.some((digit) => digit === "")}
                    >
                      {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Sign In Modal End */}

      {/* Location Modal Start */}
      {isLocation && (
        <div
          className={`location-modal-backdrop ${isLocation ? "active" : ""}`}
          onClick={() => {
            // When no location is selected, this modal is mandatory and
            // clicking the backdrop must not dismiss it.
            if (!isLocationRequired) {
              setIsLocation(false);
            }
          }}
        >
          <div className="inn" onClick={(e) => e.stopPropagation()}>
            <div className="search-wrap position-relative">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search Your City"
                className="form-control"
              />
            </div>
            <h6>Select Location</h6>
            <ul>
              {LOCATION_CITIES.map((city) => (
                <li
                  key={city.name}
                  className={
                    selectedStateName === city.stateName ? "select-city" : ""
                  }
                  onClick={() => handleCitySelect(city)}
                >
                  <div className="img">
                    <img src={city.image} alt={city.name} />
                  </div>

                  <h6>{city.name}</h6>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {/* Location Modal End */}

      {/* Search Modal Start */}
      {isSearch && (
        <InvestigationSearchModal
          stateId={selectedState?.id ?? null}
          onClose={() => setIsSearch(false)}
          onSelect={(item) => {
            const params = new URLSearchParams({
              product_type: item.product_type,
              item_id: String(item.id),
            });

            setIsSearch(false);
            router.push(`/investigation-details?${params.toString()}`);
          }}
        />
      )}
      {/* Search Modal End */}

      {/* Fixbar Start */}
      <div className={`fixbar d-block d-lg-none ${showFixbar ? "show" : "hide"}`}>
        <nav className="bottom-navigation">

          <Link href="/" className={`bottom-nav-item ${pathname === "/" ? "active" : ""}`}>
            <span className="nav-icon">
              <NavIcon active={pathname === "/"} activeIcon="/assets/images/icons/home1.svg" inactiveIcon="/assets/images/icons/home.svg" alt="Home" />
            </span>
            <span className="nav-label">Home</span>
          </Link>

          <Link href="/test-list" className={`bottom-nav-item ${pathname.startsWith("/test-list") ? "active" : ""}`}>
            <span className="nav-icon">
              <NavIcon active={pathname.startsWith("/test-list")} activeIcon="/assets/images/icons/test1.svg" inactiveIcon="/assets/images/icons/test.svg" alt="Tests" />
            </span>
            <span className="nav-label">Tests</span>
          </Link>

          <Link href="/our-package" className={`bottom-nav-item ${pathname.startsWith("/our-package") ? "active" : ""}`}>
            <span className="nav-icon">
              <NavIcon active={pathname.startsWith("/our-package")} activeIcon="/assets/images/icons/pkg1.svg" inactiveIcon="/assets/images/icons/pkg.svg" alt="Package" />
            </span>
            <span className="nav-label">Package</span>
          </Link>

          <Link href="/cart" className={`bottom-nav-item ${pathname.startsWith("/cart") ? "active" : ""}`}>
            <span className="nav-icon">
              <NavIcon active={pathname.startsWith("/cart")} activeIcon="/assets/images/icons/cart1.svg" inactiveIcon="/assets/images/icons/cart.svg" alt="Cart" />
              <span className="nav-badge">{cartCount}</span>
            </span>
            <span className="nav-label">Cart</span>
          </Link>

          <Link href="/profile" className={`bottom-nav-item ${pathname.startsWith("/profile") ? "active" : ""}`}>
            <span className="nav-icon">
              <NavIcon active={pathname.startsWith("/profile")} activeIcon="/assets/images/icons/profile1.svg" inactiveIcon="/assets/images/icons/profile.svg" alt="Profile" />
              {/* <span className="nav-badge red">1</span> */}
            </span>
            <span className="nav-label">Profile</span>
          </Link>

        </nav>
      </div>
      {/* Fixbar End */}

    </>
  );
}
