import { VAR } from "./theme";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
    container: {
        paddingHorizontal: VAR.md,
        paddingVertical: VAR.xl,
        marginTop: VAR.md,
    },
    input: {
        borderWidth: 1,
        borderColor: VAR.primary,
        padding: VAR.md,
        marginBottom: VAR.md,
        borderRadius: VAR.md,
    },
    title: {
        fontSize: VAR.title.fontSize,
        fontWeight: VAR.title.fontWeight,
        marginBottom: VAR.md,
        color: VAR.primary,
    },
    subtitle: {
        fontSize: VAR.subtitle.fontSize,
        fontWeight: VAR.subtitle.fontWeight,
        marginBottom: VAR.md,
        color: VAR.primaryDark,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    btnContainer: {
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: VAR.md,
    },
    subContainer: {
    
        flexDirection: "column",
       marginVertical: VAR.md,
    },
    paragraph: {
        fontSize: VAR.body.fontSize,
    
    marginBottom: 8,
    lineHeight: 22,
    color: VAR.text,
   
    },
    body: {
        fontSize: VAR.body.fontSize,
    },
    button: {
        backgroundColor: VAR.primary,
        padding: VAR.md,
        borderRadius: VAR.md,
        marginBottom: VAR.md,
    },
    buttonDark: {
        backgroundColor: VAR.primaryDark,
        padding: VAR.md,
        borderRadius: VAR.md,
        marginBottom: VAR.md,
    },
    buttonDanger: {
        backgroundColor: "#ef4444",
        padding: VAR.md,
        borderRadius: VAR.md,
        marginBottom: VAR.md,
    },
    buttonText: {
        color: VAR.textLight,
        fontWeight: VAR.title.fontWeight,
        textAlign: "center",
    },
    statusCard: {
    padding: VAR.xl,
    borderRadius: 20,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: VAR.xl,
  },
    statusBig: {
    ...VAR.title,
    textAlign: "center",
    marginBottom: VAR.sm,
    color: VAR.text,
  },
    errorBox: {
    padding: VAR.lg,
    borderRadius: 16,
    backgroundColor: "#fee2e2",
    borderWidth: 1,
    borderColor: "#ef4444",
  },
  errorTitle: {
    ...VAR.subtitle,
    color: "#b91c1c",
    marginBottom: VAR.sm,
  },
  errorMsg: {
    ...VAR.body,
    color: "#7f1d1d",
  },

  retryText: {
    color: "white",
    fontWeight: "600",
  },
  logBox: {
    marginTop: VAR.md,
    padding: VAR.md,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    backgroundColor: "#f9fafb",
  },
  logTitle: {
    fontWeight: "600",
    marginBottom: VAR.sm,
  },
  logLine: {
    color: "#6b7280",
    fontSize: 12,
    marginBottom: 2,
  }
})
