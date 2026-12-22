import java.util.Scanner;

public class Q15_LoginValidation {
    // Demo credentials only; replace these constants with the credentials required by your exercise.
    private static final String USERNAME = "student";
    private static final String PASSWORD = "java123";

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Username: ");
        String username = in.nextLine();
        System.out.print("Password: ");
        String password = in.nextLine();
        System.out.println(USERNAME.equals(username) && PASSWORD.equals(password)
                ? "Login successful" : "Invalid username or password");
    }
}
