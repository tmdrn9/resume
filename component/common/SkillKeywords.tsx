import { Badge } from 'reactstrap';
import { Style } from './Style';

export function SkillKeywords({ keywords }: { keywords: string[] }) {
  if (keywords.length === 0) {
    return null;
  }

  return (
    <div className="project-skill-keywords">
      {keywords.map((keyword) => (
        <Badge style={Style.skillKeywordBadge} key={keyword} color="secondary" className="mr-1">
          {keyword}
        </Badge>
      ))}
    </div>
  );
}
