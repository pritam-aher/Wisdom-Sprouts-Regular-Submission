import java.util.Scanner;

public class Q03_GreaterOfTwo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter two numbers: ");
        double a = in.nextDouble(), b = in.nextDouble();
        if (a > b) System.out.println("Greater number: " + a);
        else if (b > a) System.out.println("Greater number: " + b);
        else System.out.println("Both numbers are equal: " + a);
    }
}
