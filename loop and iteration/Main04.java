
import java.util.Scanner;

public class Main04 {

    static void greeting(String name) {
        System.out.println("Hello " + name + "!");
        System.out.println("Welcome to Java Programming.");
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.nextLine();

        greeting(name);
    }
}
