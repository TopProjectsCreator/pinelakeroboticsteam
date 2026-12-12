import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Compass, Lightbulb, Zap, Users, Heart, Sparkles, ExternalLink, Github, Youtube } from "lucide-react";
import teamPhoto2026 from "@/assets/team-photo-2026.jpg";
import ishaanPhoto from "@/assets/team/ishaan.jpg";
import teamWorkspace from "@/assets/team-workspace.jpg";
import teamBuilding from "@/assets/team-building.jpg";
import yishaanPortrait from "@/assets/team/yishaan-portrait.png.asset.json";
import arjunPortrait from "@/assets/team/arjun-portrait.png.asset.json";
import yiChenPortrait from "@/assets/team/yi-chen-portrait.png.asset.json";
import clintonPortrait from "@/assets/team/clinton-portrait.png.asset.json";
import lucasPortrait from "@/assets/team/lucas-portrait.png.asset.json";
import suhasPortrait from "@/assets/team/suhas-portrait.png.asset.json";

const teamMembers = [
  { name: "Ishaan Bansal", role: "Team Leader", photo: ishaanPhoto },
  { name: "Maksim Tarnorutskii", role: "Build Team • CAD" },
  { name: "Lucas Shamshurin", role: "Team Member", photo: lucasPortrait.url },
  { name: "Aarav Bansal", role: "Team Member" },
  { name: "Viha Apte", role: "Team Member" },
  { name: "Suhas Adavi", role: "Team Member", photo: suhasPortrait.url },
  { name: "Yi Chen", role: "Team Member", photo: yiChenPortrait.url },
  { name: "Yishaan Pr", role: "Team Member", photo: yishaanPortrait.url },
  { name: "Arjun Siravuri", role: "Team Member", photo: arjunPortrait.url },
  { name: "Clinton Yuan", role: "Budget", photo: clintonPortrait.url },
];

const About = () => {
  return <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About the Wolverines
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            Team 23442 - Building the future through robotics and teamwork
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="outline" size="lg">
              <a href="https://ftc-events.firstinspires.org/2025/team/23442" target="_blank" rel="noopener noreferrer" className="gap-2">
                View Team Profile <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://github.com/EdwardCasler/FtcRobotController" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="w-4 h-4" /> View Our Code
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.youtube.com/@FTC23442" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Youtube className="w-4 h-4" /> YouTube
              </a>
            </Button>
          </div>
        </div>

        {/* Team Image */}
        <div className="max-w-5xl mx-auto mb-16">
          <img src={teamPhoto2026} alt="Wolverines Team 23442 - 2026 Season" className="rounded-2xl shadow-card w-full h-auto" />
        </div>

        {/* Our Story */}
        <section className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-orbitron font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Founded in 2023, the Wolverines (Team 23442) emerged from PLMS in Sammamish, Washington, with a mission to explore the exciting world of robotics and STEM education.
            </p>
            <p>
              As a rookie team, we quickly learned that success in FTC robotics requires more than just building robots—it demands collaboration, innovation, critical thinking, and gracious professionalism. These values have become the foundation of our team culture.
            </p>
            <p>
              We compete in both the Spencer and Tesla leagues in Washington State, participating in the FIRST Tech Challenge program. Each season brings new challenges, new opportunities to learn, and new ways to grow as engineers and teammates.
            </p>
          </div>
        </section>

        {/* Action Photos */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <img src={teamWorkspace} alt="Team setting up workspace" className="rounded-2xl shadow-card w-full h-72 object-cover" />
            <img src={teamBuilding} alt="Team members building the robot field" className="rounded-2xl shadow-card w-full h-72 object-cover" />
          </div>
        </section>

        {/* Values */}
        <section className="mb-20">
          <h2 className="text-3xl font-orbitron font-bold mb-10 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Compass className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Discovery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Exploring new ideas and pushing the boundaries of what's possible.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Creating unique solutions through creative thinking and experimentation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Making a meaningful difference in our community through STEM.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle>Inclusion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Welcoming everyone and valuing diverse perspectives and backgrounds.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Teamwork</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Collaborating effectively and supporting each other's growth.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle>Fun</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Enjoying the journey and celebrating our achievements together.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Team Roster */}
        <section className="mb-20">
          <h2 className="text-3xl font-orbitron font-bold mb-10 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <Card key={member.name} className="hover:shadow-glow transition-shadow">
                <CardContent className="pt-6 text-center">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                  ) : (
                    <div aria-hidden="true" className="w-32 h-32 rounded-full mx-auto mb-4 bg-muted flex items-center justify-center">
                      <Users className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* What We Do */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-orbitron font-bold mb-6">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Design & Build</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We design, prototype, and build competitive robots from scratch, learning mechanical engineering, CAD, and fabrication techniques.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Programming</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our software team develops autonomous and driver-controlled programs using Java and the FTC SDK.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Outreach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We promote STEM education in our community through demonstrations, workshops, and mentoring younger students.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Competition</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We compete in FTC tournaments, forming alliances and demonstrating gracious professionalism on and off the field.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>;
};
export default About;
