import java.util.Scanner;

public class Q12_SwitchCalculator {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter first number, operator (+ - * /), and second number: ");
        double a = in.nextDouble();
        String op = in.next();
        double b = in.nextDouble();
        switch (op) {
            case "+": System.out.println("Result: " + (a + b)); break;
            case "-": System.out.println("Result: " + (a - b)); break;
            case "*": System.out.println("Result: " + (a * b)); break;
            case "/":
                if (b == 0) System.out.println("Cannot divide by zero.");
                else System.out.println("Result: " + (a / b));
                break;
            default: System.out.println("Unsupported operator.");
        }
    }
}
