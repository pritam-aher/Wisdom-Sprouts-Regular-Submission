import java.util.Scanner;

public class LoginValidation {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String validUser = "admin";
        String validPass = "1234";

        System.out.print("Enter username: ");
        String username = sc.nextLine();
        System.out.print("Enter password: ");
        String password = sc.nextLine();

        if (username.equals(validUser) && password.equals(validPass)) {
            System.out.println("Login Successful");
        } else {
            System.out.println("Invalid username or password");
        }
        sc.close();
    }
}