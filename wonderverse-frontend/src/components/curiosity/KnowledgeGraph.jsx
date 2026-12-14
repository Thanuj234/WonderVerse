import { useMemo } from "react";

const colors = {
  SPACE: "#A78BFA",
  SCIENCE: "#38BDF8",
  TECHNOLOGY: "#2DD4BF",
  PSYCHOLOGY: "#F472B6",
  NATURE: "#4ADE80",
  HISTORY: "#FBBF24",
};

const shortNames = {
  "black-holes": ["Black Holes"],
  "time-dilation": ["Time", "Dilation"],
  "dna-information": ["DNA"],
  electricity: ["Electricity"],
  "artificial-intelligence": ["Artificial", "Intelligence"],
  internet: ["Internet"],
  dreams: ["Dreams"],
  "human-memory": ["Human", "Memory"],
  bioluminescence: ["Living Light"],
  forests: ["Forests"],
  "printing-press": ["Printing", "Press"],
  "human-communication": ["Human", "Communication"],
};

export default function KnowledgeGraph({
  topics,
  connections,
  selectedId,
  onSelect,
  category,
}) {

  const width = 800;
  const height = 680;

  const centerX = width / 2;
  const centerY = height / 2;

  const nodes = useMemo(() => {

    return topics.map((topic, index) => {

      const angle =
        (2 * Math.PI * index) /
          Math.max(topics.length, 1) -
        Math.PI / 2;

      return {
        ...topic,

        x: centerX + 290 * Math.cos(angle),

        y: centerY + 265 * Math.sin(angle),

        color: colors[topic.category] || "#A78BFA",
      };
    });

  }, [topics]);

  const nodeMap = useMemo(() => {

    return new Map(
      nodes.map(node => [node.id, node])
    );

  }, [nodes]);

  const connectedIds = useMemo(() => {

    const ids = new Set();

    connections.forEach(connection => {

      if (connection.sourceTopicId === selectedId) {

        ids.add(connection.targetTopicId);

      } else if (
        connection.targetTopicId === selectedId
      ) {

        ids.add(connection.sourceTopicId);
      }
    });

    return ids;

  }, [connections, selectedId]);

  const isVisible = node => {

    return (
      !category ||
      node.category === category ||
      node.id === selectedId
    );
  };

  return (

    <div className="galaxy-graph-wrapper">

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="galaxy-graph"
        aria-label="Interactive knowledge topic network"
      >

        <defs>

          <radialGradient id="galaxy-background">

            <stop
              offset="0%"
              stopColor="#242044"
            />

            <stop
              offset="100%"
              stopColor="#101323"
            />

          </radialGradient>

          <filter id="galaxy-glow">

            <feGaussianBlur
              stdDeviation="5"
              result="blur"
            />

            <feMerge>

              <feMergeNode in="blur" />

              <feMergeNode in="SourceGraphic" />

            </feMerge>

          </filter>

        </defs>

        <rect
          width={width}
          height={height}
          rx="20"
          fill="url(#galaxy-background)"
        />

        {/* Decorative stars */}

        {Array.from({ length: 100 }, (_, index) => (

          <circle
            key={`star-${index}`}
            cx={(index * 137 + 17) % width}
            cy={(index * 83 + 23) % height}
            r={index % 5 === 0 ? 1.5 : 0.7}
            fill="#CBD5E1"
            opacity={index % 3 === 0 ? 0.5 : 0.2}
          />

        ))}

        {/* Decorative orbital rings */}

        {[90, 180, 265].map(radius => (

          <circle
            key={radius}
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="#A78BFA"
            strokeWidth="0.7"
            strokeDasharray="4 8"
            opacity="0.12"
          />

        ))}

        {/* Connections between topics */}

        {connections.map(connection => {

          const source = nodeMap.get(
            connection.sourceTopicId
          );

          const target = nodeMap.get(
            connection.targetTopicId
          );

          if (!source || !target) {
            return null;
          }

          const highlighted =
            source.id === selectedId ||
            target.id === selectedId;

          const visible =
            isVisible(source) &&
            isVisible(target);

          return (

            <line
              key={connection.id}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={
                highlighted
                  ? "#A78BFA"
                  : "#64748B"
              }
              strokeWidth={highlighted ? 2.5 : 1}
              strokeDasharray={
                highlighted ? undefined : "5 5"
              }
              opacity={
                visible
                  ? highlighted ? 0.95 : 0.3
                  : 0.07
              }
            >

              <title>
                {connection.relationship}
              </title>

            </line>

          );
        })}

        {/* Center decoration */}

        <circle
          cx={centerX}
          cy={centerY}
          r="57"
          fill="#171B30"
          stroke="#A78BFA"
          strokeOpacity="0.4"
        />

        <text
          x={centerX}
          y={centerY - 5}
          textAnchor="middle"
          fill="#A78BFA"
          fontSize="12"
          fontWeight="700"
        >

          KNOWLEDGE

        </text>

        <text
          x={centerX}
          y={centerY + 15}
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="16"
          fontWeight="700"
        >

          GALAXY

        </text>

        {/* Interactive nodes */}

        {nodes.map(node => {

          const selected = node.id === selectedId;

          const connected = connectedIds.has(node.id);

          const visible = isVisible(node);

          const labels =
            shortNames[node.slug] ||
            [node.title.slice(0, 20)];

          return (

            <g
              key={node.id}
              className="galaxy-node"
              role="button"
              tabIndex={visible ? 0 : -1}
              aria-label={`Discover ${node.title}`}
              aria-pressed={selected}
              opacity={visible ? 1 : 0.16}
              onClick={() => {

                if (visible) {
                  onSelect(node.id);
                }
              }}
              onKeyDown={event => {

                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {

                  event.preventDefault();

                  if (visible) {
                    onSelect(node.id);
                  }
                }
              }}
            >

              <title>{node.title}</title>

              <circle
                cx={node.x}
                cy={node.y}
                r={selected ? 52 : 47}
                fill={node.color}
                opacity={selected ? 0.15 : 0.05}
              />

              <circle
                cx={node.x}
                cy={node.y}
                r="40"
                fill="#1E2338"
                stroke={node.color}
                strokeWidth={
                  selected ? 3 : connected ? 2 : 1
                }
                filter={
                  selected
                    ? "url(#galaxy-glow)"
                    : undefined
                }
              />

              {labels.map((label, index) => (

                <text
                  key={index}
                  x={node.x}
                  y={
                    node.y +
                    4 +
                    (
                      index -
                      (labels.length - 1) / 2
                    ) * 14
                  }
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="11"
                  fontWeight={
                    selected ? "700" : "500"
                  }
                  pointerEvents="none"
                >

                  {label}

                </text>

              ))}

            </g>

          );
        })}

      </svg>

    </div>
  );
}