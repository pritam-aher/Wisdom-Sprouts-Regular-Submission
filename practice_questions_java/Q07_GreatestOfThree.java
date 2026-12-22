import java.util.Scanner;

public class Q07_GreatestOfThree {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter three numbers: ");
        double a = in.nextDouble(), b = in.nextDouble(), c = in.nextDouble();
        System.out.println("Greatest number: " + Math.max(a, Math.max(b, c)));
    }
}
