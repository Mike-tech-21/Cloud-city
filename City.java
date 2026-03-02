 public class City {
    private int tech = 0;
    private int finance = 0;
    private int edu = 0;

    public void completeProject(String district) {
        switch(district.toLowerCase()) {
            case "tech": tech++; break;
            case "finance": finance++; break;
            case "edu": edu++; break;
        }
    }

    public int getTech() { return tech; }
    public int getFinance() { return finance; }
    public int getEdu() { return edu; }

    public static void main(String[] args) {
        City city = new City();
        city.completeProject("tech");
        city.completeProject("tech");
        city.completeProject("finance");
        city.completeProject("edu");
        city.completeProject("edu");
        city.completeProject("edu");

        System.out.println("科技区楼层: " + city.getTech());
        System.out.println("金融区楼层: " + city.getFinance());
        System.out.println("教育区楼层: " + city.getEdu());
    }
}

