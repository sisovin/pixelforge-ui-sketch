import { Smartphone, Monitor, Server, Database, Layers3, Zap, Search, MessageSquare } from 'lucide-react';
import SystemNode from './SystemNode';
import CacheIndicator from './CacheIndicator';

const ArchitectureDiagram = () => {
  return (
    <div className="min-h-screen bg-gradient-soft p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-scale-in">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Where do We Cache Data?
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the different layers of caching in a distributed system architecture
          </p>
        </div>

        {/* Architecture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Row 1 - Client Layer */}
          <div className="relative col-span-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <SystemNode
              title="Client App"
              icon={<><Smartphone className="h-6 w-6" /><Monitor className="h-6 w-6 -ml-2" /></>}
              cacheTypes={['Client-side Cache']}
              delay={100}
              className="relative"
            >
              <CacheIndicator number={1} position="top-right" />
            </SystemNode>

            <SystemNode
              title="CDN"
              icon={<Server className="h-6 w-6" />}
              cacheTypes={['Static Data']}
              variant="gateway"
              delay={200}
              className="relative"
            >
              <CacheIndicator number={2} position="top-right" />
            </SystemNode>

            <SystemNode
              title="Load Balancer"
              icon={<Layers3 className="h-6 w-6" />}
              cacheTypes={['Cache']}
              variant="gateway"
              delay={300}
              className="relative"
            >
              <CacheIndicator number={3} position="bottom-left" />
            </SystemNode>
          </div>

          {/* Row 2 - Gateway & Message Broker */}
          <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <SystemNode
              title="API Gateway"
              icon={<Zap className="h-6 w-6" />}
              variant="gateway"
              delay={400}
            />

            <SystemNode
              title="Message Broker"
              icon={<MessageSquare className="h-6 w-6" />}
              cacheTypes={['Messages']}
              delay={500}
              className="relative"
            >
              <CacheIndicator number={4} position="bottom-right" />
            </SystemNode>
          </div>

          {/* Row 3 - Services and Distributed Systems */}
          <div className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <SystemNode
              title="Service A"
              icon={<Server className="h-6 w-6" />}
              cacheTypes={['CPU Cache', 'RAM Cache', 'Disk Cache']}
              variant="service"
              delay={600}
              className="relative"
            >
              <CacheIndicator number={5} position="bottom-left" />
            </SystemNode>

            <SystemNode
              title="Service B"
              icon={<Server className="h-6 w-6" />}
              cacheTypes={['CPU Cache', 'RAM Cache', 'Disk Cache']}
              variant="service"
              delay={700}
            />

            <SystemNode
              title="Distributed Cache"
              icon={<Database className="h-6 w-6 text-red-500" />}
              cacheTypes={['In-memory Cache']}
              delay={800}
              className="relative bg-red-50 border-red-200"
            >
              <CacheIndicator number={6} position="top-right" />
            </SystemNode>

            <SystemNode
              title="Full-text Search"
              icon={<Search className="h-6 w-6 text-blue-500" />}
              cacheTypes={['Indexed Data']}
              delay={900}
              className="relative bg-blue-50 border-blue-200"
            >
              <CacheIndicator number={7} position="bottom-left" />
            </SystemNode>
          </div>

          {/* Row 4 - Database */}
          <div className="col-span-full">
            <SystemNode
              title="Relational Database"
              icon={<Database className="h-6 w-6" />}
              cacheTypes={[
                'WAL (write-ahead log)',
                'Materialized View',
                'Bufferpool',
                'Transaction Log',
                'Replication Log'
              ]}
              variant="database"
              delay={1000}
              className="relative max-w-2xl mx-auto"
            >
              <CacheIndicator number={8} position="bottom-right" />
            </SystemNode>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-card border border-border rounded-lg p-6 animate-scale-in" style={{ animationDelay: '1100ms' }}>
          <h3 className="font-semibold text-foreground mb-4">Cache Flow Explanation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <p><strong>Client-side (1):</strong> Browser and mobile app caching</p>
              <p><strong>CDN (2):</strong> Geographic content distribution</p>
              <p><strong>Load Balancer (3):</strong> Request routing optimization</p>
              <p><strong>Message Broker (4):</strong> Async message buffering</p>
            </div>
            <div>
              <p><strong>Services (5):</strong> Multi-level service caching</p>
              <p><strong>Distributed Cache (6):</strong> Shared memory store</p>
              <p><strong>Search Engine (7):</strong> Pre-indexed query results</p>
              <p><strong>Database (8):</strong> Multiple storage optimizations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;