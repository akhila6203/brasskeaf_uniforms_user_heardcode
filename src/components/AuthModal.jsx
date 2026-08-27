import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthModal({
  mode = "login",
  onClose,
  onSuccess,
}) {
  const [view, setView] = useState(mode);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    login,
    forgotPassword,
  } = useAuth();

  const changeView = (nextView) => {
    setView(nextView);
    setMessage("");
    setError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const submit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const form = new FormData(e.currentTarget);

    /* =========================================================
       REGISTER
    ========================================================= */
    if (view === "register") {
      const firstName = form.get("firstName")?.trim();
      const lastName = form.get("lastName")?.trim();
      const email = form.get("email")?.trim();
      const phone = form.get("phone")?.trim();
      const password = form.get("password");
      const confirmPassword = form.get("confirmPassword");

      if (password !== confirmPassword) {
        setError("Password and confirm password do not match.");
        return;
      }

      const result = register({
        name: `${firstName} ${lastName}`.trim(),
        firstName,
        lastName,
        email,
        phone,
        password,
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setMessage(result.message);

      setTimeout(() => {
        changeView("login");
      }, 900);

      return;
    }

    /* =========================================================
       FORGOT PASSWORD
    ========================================================= */
    if (view === "forgot") {
      const email = form.get("email")?.trim();

      const result = forgotPassword(email);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setMessage(result.message);
      return;
    }

    /* =========================================================
       LOGIN
    ========================================================= */
    const result = login({
      email: form.get("email")?.trim(),
      password: form.get("password"),
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    onSuccess?.();
    onClose?.();
  };

  /* =========================================================
     LEFT SIDE CONTENT
  ========================================================= */

  const leftContent = {
    login: {
      smallTitle: "Brass Leaf Uniforms",
      heading: "Welcome Back",
      description:
        "Sign in to manage your school uniform orders, saved addresses and account details.",
      points: [
        "View your complete order history",
        "Manage saved delivery addresses",
        "Track your uniform orders",
      ],
      icon: LockKeyhole,
    },

    register: {
      smallTitle: "Brass Leaf Uniforms",
      heading: "Create Your Account",
      description:
        "Register your account for a faster and easier school uniform shopping experience.",
      points: [
        "Save multiple delivery addresses",
        "Checkout faster on future orders",
        "View and track every placed order",
      ],
      icon: UserRound,
    },

    forgot: {
      smallTitle: "Brass Leaf Uniforms",
      heading: "Account Recovery",
      description:
        "Use your registered email address to recover access to your Brass Leaf account.",
      points: [
        "Enter your registered email",
        "Receive password reset instructions",
        "Return securely to your account",
      ],
      icon: KeyRound,
    },
  };

  const currentContent = leftContent[view];
  const LeftIcon = currentContent.icon;

  return (
    /* =========================================================
       MAIN MODAL OVERLAY

       IMPORTANT MOBILE FIX:
       - overflow-y-auto
       - items-start on mobile
       - min-h-full
       - modal gets top/bottom space
       - entire popup can scroll
    ========================================================= */
    <div
      className="
        fixed
        inset-0
        z-[300]
        overflow-y-auto
        bg-[#243346]/70
        backdrop-blur-sm
      "
    >
      {/* =====================================================
          SCROLL WRAPPER
      ===================================================== */}
      <div
        className="
          flex
          min-h-full
          w-full
          items-start
          justify-center
          px-3
          py-3
          sm:px-5
          sm:py-5
          md:items-center
        "
      >
        {/* =====================================================
            MODAL BOX
        ===================================================== */}
        <div
          className="
            relative
            grid
            w-full
            max-w-4xl
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            sm:rounded-3xl
            md:grid-cols-[42%_58%]
          "
        >
          {/* =================================================
              CLOSE BUTTON
          ================================================= */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="
              absolute
              right-3
              top-3
              z-50
              grid
              h-10
              w-10
              place-items-center
              rounded-full
              border
              border-slate-100
              bg-white
              text-slate-500
              shadow-md
              transition
              hover:bg-[#D9A537]
              hover:text-white
              sm:right-4
              sm:top-4
            "
          >
            <X size={19} />
          </button>

          {/* =================================================
              LEFT SECTION
          ================================================= */}
          <div
            className="
              bg-[#243346]
              px-5
              pb-7
              pt-16
              text-white
              sm:px-8
              sm:pb-8
              sm:pt-14
              md:flex
              md:min-h-[560px]
              md:flex-col
              md:justify-center
              md:px-9
              md:py-10
            "
          >
            <div>
              {/* ICON */}
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white">
                <LeftIcon
                  size={24}
                  className="text-[#D9A537]"
                />
              </div>

              {/* SMALL TITLE */}
              <p className="mt-6 text-xs font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
                {currentContent.smallTitle}
              </p>

              {/* HEADING */}
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                {currentContent.heading}
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300 sm:text-base">
                {currentContent.description}
              </p>

              {/* POINTS */}
              <div className="mt-7 space-y-4">
                {currentContent.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A537]" />

                    <span className="text-sm leading-6 text-slate-300">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT SECTION
          ================================================= */}
          <div
            className="
              px-5
              py-7
              sm:px-8
              sm:py-9
              md:px-10
            "
          >
            <div className="mx-auto w-full max-w-md">

              {/* =================================================
                  LOGIN
              ================================================= */}
              {view === "login" && (
                <>
                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                    Account Login
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
                    Welcome Back
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Login to continue shopping and manage your Brass Leaf
                    account.
                  </p>

                  <form
                    onSubmit={submit}
                    className="mt-7"
                  >
                    {/* EMAIL */}
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                        Username / Email
                      </label>

                      <div className="relative">
                        <Mail
                          size={17}
                          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          name="email"
                          type="text"
                          required
                          placeholder="Enter your email"
                          className="input-field h-11 w-full !pl-12 !pr-4"
                        />
                      </div>
                    </div>

                    {/* PASSWORD */}
                    <div className="mt-5">
                      <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                        Password
                      </label>

                      <div className="relative">
                        <LockKeyhole
                          size={17}
                          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          name="password"
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="Enter your password"
                          className="input-field h-11 w-full !pl-12 !pr-12"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword((prev) => !prev)
                          }
                          aria-label={
                            showPassword
                              ? "Hide password"
                              : "Show password"
                          }
                          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* FORGOT PASSWORD */}
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          changeView("forgot")
                        }
                        className="text-xs font-bold text-[#D9A537] transition hover:text-[#243346] sm:text-sm"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    {/* ERROR */}
                    {error && (
                      <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
                        {error}
                      </p>
                    )}

                    {/* SUCCESS MESSAGE */}
                    {message && (
                      <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
                        {message}
                      </p>
                    )}

                    {/* LOGIN BUTTON */}
                    <button
                      type="submit"
                      className="btn-gold mt-5 w-full justify-center"
                    >
                      Login
                    </button>
                  </form>

                  {/* CREATE ACCOUNT */}
                  <div className="mt-6 border-t border-slate-100 pt-5 text-center">
                    <p className="text-sm text-slate-500">
                      New to Brass Leaf?{" "}

                      <button
                        type="button"
                        onClick={() =>
                          changeView("register")
                        }
                        className="font-black text-[#243346] transition hover:text-[#D9A537]"
                      >
                        Create Account
                      </button>
                    </p>
                  </div>
                </>
              )}

              {/* =================================================
                  REGISTER
              ================================================= */}
              {view === "register" && (
                <>
                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                    Registration
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
                    Create Account
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Create your Brass Leaf account with the details below.
                  </p>

                  <form
                    onSubmit={submit}
                    className="mt-6"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                      {/* FIRST NAME */}
                      <div>
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          First Name
                        </label>

                        <input
                          name="firstName"
                          type="text"
                          required
                          placeholder="First name"
                          className="input-field h-11 w-full !px-4"
                        />
                      </div>

                      {/* LAST NAME */}
                      <div>
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          Last Name
                        </label>

                        <input
                          name="lastName"
                          type="text"
                          required
                          placeholder="Last name"
                          className="input-field h-11 w-full !px-4"
                        />
                      </div>

                      {/* EMAIL */}
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          Email Address
                        </label>

                        <div className="relative">
                          <Mail
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            name="email"
                            type="email"
                            required
                            placeholder="Enter email address"
                            className="input-field h-11 w-full !pl-12 !pr-4"
                          />
                        </div>
                      </div>

                      {/* MOBILE */}
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          Mobile Number
                        </label>

                        <div className="relative">
                          <Phone
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            name="phone"
                            type="tel"
                            required
                            placeholder="Enter mobile number"
                            className="input-field h-11 w-full !pl-12 !pr-4"
                          />
                        </div>
                      </div>

                      {/* PASSWORD */}
                      <div>
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          Password
                        </label>

                        <div className="relative">
                          <LockKeyhole
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            name="password"
                            type={
                              showPassword
                                ? "text"
                                : "password"
                            }
                            required
                            placeholder="Password"
                            className="input-field h-11 w-full !pl-12 !pr-12"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowPassword(
                                (prev) => !prev
                              )
                            }
                            aria-label={
                              showPassword
                                ? "Hide password"
                                : "Show password"
                            }
                            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* CONFIRM PASSWORD */}
                      <div>
                        <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                          Confirm Password
                        </label>

                        <div className="relative">
                          <LockKeyhole
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            name="confirmPassword"
                            type={
                              showConfirmPassword
                                ? "text"
                                : "password"
                            }
                            required
                            placeholder="Confirm password"
                            className="input-field h-11 w-full !pl-12 !pr-12"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword(
                                (prev) => !prev
                              )
                            }
                            aria-label={
                              showConfirmPassword
                                ? "Hide confirm password"
                                : "Show confirm password"
                            }
                            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
                          >
                            {showConfirmPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* ERROR */}
                    {error && (
                      <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
                        {error}
                      </p>
                    )}

                    {/* SUCCESS */}
                    {message && (
                      <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
                        {message}
                      </p>
                    )}

                    {/* CREATE ACCOUNT BUTTON */}
                    <button
                      type="submit"
                      className="btn-gold mt-5 w-full justify-center"
                    >
                      Create Account
                    </button>
                  </form>

                  {/* LOGIN LINK */}
                  <div className="mt-5 border-t border-slate-100 pt-5 text-center">
                    <p className="text-sm text-slate-500">
                      Already have an account?{" "}

                      <button
                        type="button"
                        onClick={() =>
                          changeView("login")
                        }
                        className="font-black text-[#243346] transition hover:text-[#D9A537]"
                      >
                        Login
                      </button>
                    </p>
                  </div>
                </>
              )}

              {/* =================================================
                  FORGOT PASSWORD
              ================================================= */}
              {view === "forgot" && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      changeView("login")
                    }
                    className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#D9A537]"
                  >
                    <ArrowLeft size={16} />
                    Back to Login
                  </button>

                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                    Password Recovery
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
                    Forgot Password?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Enter your registered email address to receive password
                    reset instructions.
                  </p>

                  <form
                    onSubmit={submit}
                    className="mt-7"
                  >
                    {/* EMAIL */}
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-[#243346]">
                        Email Address
                      </label>

                      <div className="relative">
                        <Mail
                          size={17}
                          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="Enter registered email"
                          className="input-field h-11 w-full !pl-12 !pr-4"
                        />
                      </div>
                    </div>

                    {/* ERROR */}
                    {error && (
                      <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
                        {error}
                      </p>
                    )}

                    {/* SUCCESS */}
                    {message && (
                      <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
                        {message}
                      </p>
                    )}

                    {/* SEND BUTTON */}
                    <button
                      type="submit"
                      className="btn-gold mt-5 w-full justify-center"
                    >
                      Send Reset Link
                    </button>
                  </form>

                  {/* BACK LOGIN */}
                  <div className="mt-5 border-t border-slate-100 pt-5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        changeView("login")
                      }
                      className="text-sm font-black text-[#243346] transition hover:text-[#D9A537]"
                    >
                      Back to Login
                    </button>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


// import {
//   ArrowLeft,
//   Eye,
//   EyeOff,
//   KeyRound,
//   LockKeyhole,
//   Mail,
//   Phone,
//   UserRound,
//   X,
// } from "lucide-react";
// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";

// export default function AuthModal({
//   mode = "login",
//   onClose,
//   onSuccess,
// }) {
//   const [view, setView] = useState(mode);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
// const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const {
//     register,
//     login,
//     forgotPassword,
//   } = useAuth();

//   const changeView = (nextView) => {
//     setView(nextView);
//     setMessage("");
//     setError("");
//   };

//   const submit = (e) => {
//     e.preventDefault();

//     setError("");
//     setMessage("");

//     const form = new FormData(e.currentTarget);

//     if (view === "register") {
//       const firstName = form.get("firstName")?.trim();
//       const lastName = form.get("lastName")?.trim();
//       const email = form.get("email")?.trim();
//       const phone = form.get("phone")?.trim();
//       const password = form.get("password");
//       const confirmPassword = form.get("confirmPassword");

//       if (password !== confirmPassword) {
//         setError("Password and confirm password do not match.");
//         return;
//       }

//       const result = register({
//         name: `${firstName} ${lastName}`.trim(),
//         firstName,
//         lastName,
//         email,
//         phone,
//         password,
//       });

//       if (!result.ok) {
//         setError(result.message);
//         return;
//       }

//       setMessage(result.message);

//       setTimeout(() => {
//         changeView("login");
//       }, 900);

//       return;
//     }

//     if (view === "forgot") {
//       const email = form.get("email")?.trim();

//       const result = forgotPassword(email);

//       if (!result.ok) {
//         setError(result.message);
//         return;
//       }

//       setMessage(result.message);
//       return;
//     }

//     const result = login({
//       email: form.get("email")?.trim(),
//       password: form.get("password"),
//     });

//     if (!result.ok) {
//       setError(result.message);
//       return;
//     }

//     onSuccess?.();
//     onClose?.();
//   };

//   const leftContent = {
//     login: {
//       smallTitle: "Brass Leaf Uniforms",
//       heading: "Welcome Back",
//       description:
//         "Sign in to manage your school uniform orders, saved addresses and account details.",
//       points: [
//         "View your complete order history",
//         "Manage saved delivery addresses",
//         "Track your uniform orders",
//       ],
//       icon: LockKeyhole,
//     },

//     register: {
//       smallTitle: "Brass Leaf Uniforms",
//       heading: "Create Your Account",
//       description:
//         "Register your account for a faster and easier school uniform shopping experience.",
//       points: [
//         "Save multiple delivery addresses",
//         "Checkout faster on future orders",
//         "View and track every placed order",
//       ],
//       icon: UserRound,
//     },

//     forgot: {
//       smallTitle: "Brass Leaf Uniforms",
//       heading: "Account Recovery",
//       description:
//         "Use your registered email address to recover access to your Brass Leaf account.",
//       points: [
//         "Enter your registered email",
//         "Receive password reset instructions",
//         "Return securely to your account",
//       ],
//       icon: KeyRound,
//     },
//   };

//   const currentContent = leftContent[view];
//   const LeftIcon = currentContent.icon;

//   return (
//     <div className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto bg-[#243346]/70 p-3 backdrop-blur-sm sm:p-5">

//       <div className="relative my-4 grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-[42%_58%]">

//         {/* CLOSE */}
//         <button
//           type="button"
//           onClick={onClose}
//           aria-label="Close"
//           className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-500 shadow-sm transition hover:text-[#D9A537]"
//         >
//           <X size={18} />
//         </button>

//         {/* LEFT */}
//         <div className="bg-[#243346] px-6 py-8 text-white sm:px-8 md:flex md:min-h-[560px] md:flex-col md:justify-center md:px-9">

//           <div>

//             <div className="grid h-12 w-12 place-items-center rounded-xl bg-white">
//               <LeftIcon
//                 size={24}
//                 className="text-[#D9A537]"
//               />
//             </div>

//             <p className="mt-6 text-xs font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
//               {currentContent.smallTitle}
//             </p>

//             <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
//               {currentContent.heading}
//             </h2>

//             <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300 sm:text-base">
//               {currentContent.description}
//             </p>

//             <div className="mt-7 space-y-4">

//               {currentContent.points.map((point) => (
//                 <div
//                   key={point}
//                   className="flex items-start gap-3"
//                 >
//                   <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A537]" />

//                   <span className="text-sm leading-6 text-slate-300">
//                     {point}
//                   </span>
//                 </div>
//               ))}

//             </div>

//           </div>

//         </div>

//         {/* RIGHT */}
//         <div className="px-5 py-7 sm:px-8 sm:py-9 md:px-10">

//           <div className="mx-auto w-full max-w-md">

//             {/* =================================================
//                 LOGIN
//                 ================================================= */}
//             {view === "login" && (
//               <>
//                 <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                   Account Login
//                 </p>

//                 <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
//                   Welcome Back
//                 </h3>

//                 <p className="mt-2 text-sm leading-6 text-slate-500">
//                   Login to continue shopping and manage your Brass Leaf account.
//                 </p>

//                 <form
//                   onSubmit={submit}
//                   className="mt-7"
//                 >

//                   {/* Email */}
//                   <div>
//                     <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                       Username / Email
//                     </label>

//                     <div className="relative">

//                       <Mail
//                         size={17}
//                         className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//                       />

//                       <input
//                         name="email"
//                         type="text"
//                         required
//                         placeholder="Enter your email"
//                         className="input-field h-11 w-full !pl-12 !pr-4"
//                       />

//                     </div>
//                   </div>

//                   {/* Password */}
//                   <div className="mt-5">
//   <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//     Password
//   </label>

//   <div className="relative">
//     <LockKeyhole
//       size={17}
//       className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//     />

//     <input
//       name="password"
//       type={showPassword ? "text" : "password"}
//       required
//       placeholder="Enter your password"
//       className="input-field h-11 w-full !pl-12 !pr-12"
//     />

//     <button
//       type="button"
//       onClick={() => setShowPassword((prev) => !prev)}
//       aria-label={showPassword ? "Hide password" : "Show password"}
//       className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
//     >
//       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//     </button>
//   </div>
// </div>

//                   {/* Forgot */}
//                   <div className="mt-3 flex justify-end">

//                     <button
//                       type="button"
//                       onClick={() =>
//                         changeView("forgot")
//                       }
//                       className="text-xs font-bold text-[#D9A537] transition hover:text-[#243346] sm:text-sm"
//                     >
//                       Forgot Password?
//                     </button>

//                   </div>

//                   {error && (
//                     <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
//                       {error}
//                     </p>
//                   )}

//                   {message && (
//                     <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
//                       {message}
//                     </p>
//                   )}

//                   <button
//                     type="submit"
//                     className="btn-gold mt-5 w-full justify-center"
//                   >
//                     Login
//                   </button>

//                 </form>

//                 <div className="mt-6 border-t border-slate-100 pt-5 text-center">

//                   <p className="text-sm text-slate-500">
//                     New to Brass Leaf?{" "}

//                     <button
//                       type="button"
//                       onClick={() =>
//                         changeView("register")
//                       }
//                       className="font-black text-[#243346] transition hover:text-[#D9A537]"
//                     >
//                       Create Account
//                     </button>
//                   </p>

//                 </div>
//               </>
//             )}

//             {/* =================================================
//                 REGISTER
//                 ================================================= */}
//             {view === "register" && (
//               <>
//                 <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                   Registration
//                 </p>

//                 <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
//                   Create Account
//                 </h3>

//                 <p className="mt-2 text-sm leading-6 text-slate-500">
//                   Create your Brass Leaf account with the details below.
//                 </p>

//                 <form
//                   onSubmit={submit}
//                   className="mt-6"
//                 >

//                   <div className="grid gap-4 sm:grid-cols-2">

//                     {/* First Name */}
//                     <div>

//                       <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                         First Name
//                       </label>

//                       <input
//                         name="firstName"
//                         type="text"
//                         required
//                         placeholder="First name"
//                         className="input-field h-11 w-full !px-4"
//                       />

//                     </div>

//                     {/* Last Name */}
//                     <div>

//                       <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                         Last Name
//                       </label>

//                       <input
//                         name="lastName"
//                         type="text"
//                         required
//                         placeholder="Last name"
//                         className="input-field h-11 w-full !px-4"
//                       />

//                     </div>

//                     {/* Email */}
//                     <div className="sm:col-span-2">

//                       <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                         Email Address
//                       </label>

//                       <div className="relative">

//                         <Mail
//                           size={17}
//                           className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//                         />

//                         <input
//                           name="email"
//                           type="email"
//                           required
//                           placeholder="Enter email address"
//                           className="input-field h-11 w-full !pl-12 !pr-4"
//                         />

//                       </div>

//                     </div>

//                     {/* Mobile */}
//                     <div className="sm:col-span-2">

//                       <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                         Mobile Number
//                       </label>

//                       <div className="relative">

//                         <Phone
//                           size={17}
//                           className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//                         />

//                         <input
//                           name="phone"
//                           type="tel"
//                           required
//                           placeholder="Enter mobile number"
//                           className="input-field h-11 w-full !pl-12 !pr-4"
//                         />

//                       </div>

//                     </div>

//                     {/* Password */}
//                     <div>
//   <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//     Password
//   </label>

//   <div className="relative">
//     <LockKeyhole
//       size={17}
//       className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//     />

//     <input
//       name="password"
//       type={showPassword ? "text" : "password"}
//       required
//       placeholder="Password"
//       className="input-field h-11 w-full !pl-12 !pr-12"
//     />

//     <button
//       type="button"
//       onClick={() => setShowPassword((prev) => !prev)}
//       aria-label={showPassword ? "Hide password" : "Show password"}
//       className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
//     >
//       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//     </button>
//   </div>
// </div>
// <div>
//   <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//     Confirm Password
//   </label>

//   <div className="relative">
//     <LockKeyhole
//       size={17}
//       className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//     />

//     <input
//       name="confirmPassword"
//       type={showConfirmPassword ? "text" : "password"}
//       required
//       placeholder="Confirm password"
//       className="input-field h-11 w-full !pl-12 !pr-12"
//     />

//     <button
//       type="button"
//       onClick={() =>
//         setShowConfirmPassword((prev) => !prev)
//       }
//       aria-label={
//         showConfirmPassword
//           ? "Hide confirm password"
//           : "Show confirm password"
//       }
//       className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-[#D9A537]"
//     >
//       {showConfirmPassword ? (
//         <EyeOff size={18} />
//       ) : (
//         <Eye size={18} />
//       )}
//     </button>
//   </div>
// </div>

//                   </div>

//                   {error && (
//                     <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
//                       {error}
//                     </p>
//                   )}

//                   {message && (
//                     <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
//                       {message}
//                     </p>
//                   )}

//                   <button
//                     type="submit"
//                     className="btn-gold mt-5 w-full justify-center"
//                   >
//                     Create Account
//                   </button>

//                 </form>

//                 <div className="mt-5 border-t border-slate-100 pt-5 text-center">

//                   <p className="text-sm text-slate-500">
//                     Already have an account?{" "}

//                     <button
//                       type="button"
//                       onClick={() =>
//                         changeView("login")
//                       }
//                       className="font-black text-[#243346] transition hover:text-[#D9A537]"
//                     >
//                       Login
//                     </button>
//                   </p>

//                 </div>
//               </>
//             )}

//             {/* =================================================
//                 FORGOT PASSWORD
//                 ================================================= */}
//             {view === "forgot" && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() =>
//                     changeView("login")
//                   }
//                   className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#D9A537]"
//                 >
//                   <ArrowLeft size={16} />
//                   Back to Login
//                 </button>

//                 <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
//                   Password Recovery
//                 </p>

//                 <h3 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl">
//                   Forgot Password?
//                 </h3>

//                 <p className="mt-2 text-sm leading-6 text-slate-500">
//                   Enter your registered email address to receive password reset instructions.
//                 </p>

//                 <form
//                   onSubmit={submit}
//                   className="mt-7"
//                 >

//                   <div>

//                     <label className="mb-1.5 block text-sm font-bold text-[#243346]">
//                       Email Address
//                     </label>

//                     <div className="relative">

//                       <Mail
//                         size={17}
//                         className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
//                       />

//                       <input
//                         name="email"
//                         type="email"
//                         required
//                         placeholder="Enter registered email"
//                         className="input-field h-11 w-full !pl-12 !pr-4"
//                       />

//                     </div>

//                   </div>

//                   {error && (
//                     <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
//                       {error}
//                     </p>
//                   )}

//                   {message && (
//                     <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">
//                       {message}
//                     </p>
//                   )}

//                   <button
//                     type="submit"
//                     className="btn-gold mt-5 w-full justify-center"
//                   >
//                     Send Reset Link
//                   </button>

//                 </form>

//                 <div className="mt-5 border-t border-slate-100 pt-5 text-center">

//                   <button
//                     type="button"
//                     onClick={() =>
//                       changeView("login")
//                     }
//                     className="text-sm font-black text-[#243346] transition hover:text-[#D9A537]"
//                   >
//                     Back to Login
//                   </button>

//                 </div>
//               </>
//             )}

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

