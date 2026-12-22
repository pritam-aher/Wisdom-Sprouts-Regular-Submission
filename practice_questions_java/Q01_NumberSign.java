
import java.util.Scanner;

public class Q01_NumberSign {

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter a number: ");
        double n = in.nextDouble();
        if (n > 0) {
            System.out.println("Positive"); 
        }else if (n < 0) {
            System.out.println("Negative"); 
        }else {
            System.out.println("Zero");
        }
    }
}
