import Swal from "sweetalert2";

export const getSwalColors = () => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");
  return {
    background: isDark ? "#111827" : "#ffffff",
    color: isDark ? "#f8fafc" : "#0f172a",
    confirmButtonColor: "#e11d48",
    cancelButtonColor: isDark ? "#334155" : "#e2e8f0",
  };
};

export const showAlert = ({
  icon = "info",
  title,
  text,
  confirmButtonText = "OK",
  timer,
  showConfirmButton = true,
  ...rest
}) => {
  const colors = getSwalColors();
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonText,
    timer,
    showConfirmButton,
    background: colors.background,
    color: colors.color,
    confirmButtonColor: colors.confirmButtonColor,
    ...rest,
  });
};

export const showSuccess = (title, text, timer = 1800) =>
  showAlert({
    icon: "success",
    title,
    text,
    timer,
    showConfirmButton: !timer,
  });

export const showError = (title = "Something went wrong", text) =>
  showAlert({
    icon: "error",
    title,
    text,
  });

export const showConfirm = async ({
  title = "Are you sure?",
  text = "This action cannot be undone.",
  confirmButtonText = "Confirm",
  cancelButtonText = "Cancel",
  icon = "warning",
}) => {
  const colors = getSwalColors();
  const isDark = document.documentElement.classList.contains("dark");
  const result = await Swal.fire({
    icon,
    title,
    text,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    background: colors.background,
    color: colors.color,
    confirmButtonColor: colors.confirmButtonColor,
    cancelButtonColor: isDark ? "#334155" : "#64748b",
  });
  return result.isConfirmed;
};
